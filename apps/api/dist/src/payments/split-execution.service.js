var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { ConflictException, ForbiddenException, Injectable, Inject, NotFoundException, ServiceUnavailableException, } from '@nestjs/common';
import { KycStatus, LedgerAccountType, LedgerDirection, PaymentKind, PaymentStatus, SplitAllocationStatus, SplitDestinationType, SplitExecutionStatus, TransferStatus, } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LedgerService } from '../ledger/ledger.service.js';
import { calculateSplit } from '../split-engine/split-calculator.js';
import { decryptPayoutAccount } from '../beneficiaries/payout-crypto.js';
import { PaystackHttpError } from './paystack.client.js';
import { PAYMENT_PROVIDER, } from './payment-provider.js';
let SplitExecutionService = class SplitExecutionService {
    prisma;
    ledger;
    provider;
    constructor(prisma, ledger, provider) {
        this.prisma = prisma;
        this.ledger = ledger;
        this.provider = provider;
    }
    async recordVerifiedSalary(tx, input) {
        const provider = input.provider ?? 'PAYSTACK';
        const idempotencyKey = input.idempotencyKey ?? `${provider.toLowerCase()}-in:${input.providerPaymentId}`;
        const prior = await tx.salaryReceipt.findFirst({
            where: {
                collectionAccountId: input.collectionAccountId,
                providerEventId: input.providerEventId,
            },
            select: { splitExecution: { select: { id: true } } },
        });
        if (prior?.splitExecution)
            return prior.splitExecution.id;
        const priorPayment = await tx.payment.findUnique({
            where: { idempotencyKey },
            include: { salaryReceipt: { include: { splitExecution: true } } },
        });
        if (priorPayment?.salaryReceipt) {
            const priorReceipt = priorPayment.salaryReceipt;
            if (priorReceipt.userId !== input.userId ||
                priorReceipt.collectionAccountId !== input.collectionAccountId ||
                priorReceipt.amountMinor !== input.amountMinor ||
                priorReceipt.currency !== input.currency)
                throw new ConflictException('Idempotency key was already used for another salary payment');
            if (priorReceipt.splitExecution)
                return priorReceipt.splitExecution.id;
        }
        const account = await tx.collectionAccount.findFirst({
            where: {
                id: input.collectionAccountId,
                userId: input.userId,
                provider,
                status: 'ACTIVE',
            },
            include: { ledgerAccount: true },
        });
        if (!account?.ledgerAccount)
            throw new ConflictException('Collection account is not ready for salary processing');
        const providerBalanceId = `sys_${provider.toLowerCase()}_ngn`;
        const providerBalance = await tx.ledgerAccount.upsert({
            where: { id: providerBalanceId },
            create: {
                id: providerBalanceId,
                name: `${provider} clearing balance NGN`,
                type: LedgerAccountType.PROVIDER_CLEARING,
                currency: 'NGN',
            },
            update: {},
        });
        const payment = await tx.payment.create({
            data: {
                provider,
                kind: PaymentKind.SALARY_PAY_IN,
                providerPaymentId: input.providerPaymentId,
                idempotencyKey,
                amountMinor: input.amountMinor,
                currency: input.currency,
                status: PaymentStatus.CONFIRMED,
                confirmedAt: input.confirmedAt,
                metadata: {
                    reference: input.reference,
                    ...(provider === 'MOCK' ? { simulated: true, demo: true } : {}),
                },
            },
        });
        const receipt = await tx.salaryReceipt.create({
            data: {
                userId: input.userId,
                collectionAccountId: input.collectionAccountId,
                paymentId: payment.id,
                providerEventId: input.providerEventId,
                amountMinor: input.amountMinor,
                currency: input.currency,
                confirmedAt: input.confirmedAt,
            },
        });
        const execution = await tx.splitExecution.create({
            data: {
                userId: input.userId,
                salaryReceiptId: receipt.id,
                idempotencyKey: `salary-execution:${receipt.id}`,
                salaryAmountMinor: input.amountMinor,
                allocatedMinor: BigInt(0),
                remainingMinor: input.amountMinor,
                currency: 'NGN',
                trigger: input.trigger ?? (provider === 'MOCK' ? 'MOCK_DEMO' : 'PAYSTACK_WEBHOOK'),
                status: SplitExecutionStatus.PROCESSING,
            },
        });
        await this.ledger.postInTransaction(tx, {
            reference: `salary:${input.providerPaymentId}`,
            idempotencyKey: `salary-receipt:${input.providerPaymentId}`,
            description: `Confirmed salary received to ${provider} collection account`,
            currency: 'NGN',
            splitExecutionId: execution.id,
            entries: [
                {
                    ledgerAccountId: providerBalance.id,
                    direction: LedgerDirection.DEBIT,
                    amountMinor: input.amountMinor,
                },
                {
                    ledgerAccountId: account.ledgerAccount.id,
                    direction: LedgerDirection.CREDIT,
                    amountMinor: input.amountMinor,
                },
            ],
        });
        const latestKyc = await tx.kYCVerification.findFirst({
            where: { userId: input.userId },
            orderBy: { createdAt: 'desc' },
            select: { status: true },
        });
        const approved = latestKyc?.status === KycStatus.APPROVED;
        if (!approved) {
            await tx.splitExecution.update({
                where: { id: execution.id },
                data: { status: SplitExecutionStatus.BLOCKED, completedAt: new Date() },
            });
            return execution.id;
        }
        await this.allocateInTransaction(tx, execution.id, input.userId, input.amountMinor, account.ledgerAccount.id, input.trigger ?? (provider === 'MOCK' ? 'MOCK_DEMO' : 'PAYSTACK_WEBHOOK'));
        return execution.id;
    }
    async runNow(userId, receiptId) {
        const executionId = await this.prisma.$transaction(async (tx) => {
            await tx.$queryRaw `SELECT "id" FROM "SalaryReceipt" WHERE "id"=${receiptId} AND "userId"=${userId} FOR UPDATE`;
            const receipt = await tx.salaryReceipt.findFirst({
                where: { id: receiptId, userId },
                include: {
                    splitExecution: true,
                    collectionAccount: { include: { ledgerAccount: true } },
                },
            });
            if (!receipt)
                throw new NotFoundException('Confirmed salary receipt not found');
            const latestKyc = await tx.kYCVerification.findFirst({
                where: { userId },
                orderBy: { createdAt: 'desc' },
                select: { status: true },
            });
            const approved = latestKyc?.status === KycStatus.APPROVED;
            let execution = receipt.splitExecution;
            if (!approved) {
                if (!execution)
                    execution = await tx.splitExecution.create({
                        data: {
                            userId,
                            salaryReceiptId: receipt.id,
                            idempotencyKey: `salary-execution:${receipt.id}`,
                            salaryAmountMinor: receipt.amountMinor,
                            allocatedMinor: BigInt(0),
                            remainingMinor: receipt.amountMinor,
                            currency: receipt.currency,
                            trigger: 'MANUAL',
                            status: SplitExecutionStatus.BLOCKED,
                            completedAt: new Date(),
                        },
                    });
                if (execution.status === SplitExecutionStatus.BLOCKED)
                    return execution.id;
                throw new ForbiddenException('KYC approval is required before financial execution');
            }
            if (execution && execution.status !== SplitExecutionStatus.BLOCKED) {
                if (execution.status === SplitExecutionStatus.PROCESSING)
                    return execution.id;
                throw new ConflictException('This confirmed salary has already been processed and cannot be run again');
            }
            if (!receipt.collectionAccount.ledgerAccount)
                throw new ConflictException('Collection ledger account is missing');
            if (!execution)
                execution = await tx.splitExecution.create({
                    data: {
                        userId,
                        salaryReceiptId: receipt.id,
                        idempotencyKey: `salary-execution:${receipt.id}`,
                        salaryAmountMinor: receipt.amountMinor,
                        allocatedMinor: BigInt(0),
                        remainingMinor: receipt.amountMinor,
                        currency: receipt.currency,
                        trigger: 'MANUAL',
                        status: SplitExecutionStatus.PROCESSING,
                    },
                });
            else
                await tx.splitExecution.update({
                    where: { id: execution.id },
                    data: {
                        status: SplitExecutionStatus.PROCESSING,
                        completedAt: null,
                        trigger: 'MANUAL',
                    },
                });
            await this.allocateInTransaction(tx, execution.id, userId, receipt.amountMinor, receipt.collectionAccount.ledgerAccount.id, 'MANUAL');
            return execution.id;
        });
        await this.dispatchPendingTransfers(executionId);
        return this.getExecution(userId, executionId);
    }
    async dispatchPendingTransfers(executionId) {
        const pending = await this.prisma.transfer.findMany({
            where: { splitExecutionId: executionId, status: TransferStatus.PENDING },
            include: { payment: true, beneficiary: true, splitAllocation: true },
        });
        for (const transfer of pending)
            await this.dispatchTransfer(transfer.id);
    }
    async reconcileTransfer(userId, transferId) {
        const transfer = await this.prisma.transfer.findFirst({
            where: { id: transferId, splitExecution: { userId } },
            include: { payment: true },
        });
        if (!transfer)
            throw new NotFoundException('Transfer not found');
        if (transfer.payment.provider === 'MOCK')
            throw new ConflictException('Use the demo outcome action for mock transfers');
        if (!transfer.providerReference)
            throw new ConflictException('Transfer has no provider reference to reconcile');
        if (transfer.status !== TransferStatus.PROCESSING &&
            transfer.status !== TransferStatus.REQUIRES_RECONCILIATION)
            return transfer;
        let result;
        try {
            result = await this.provider.verifyTransfer(transfer.providerReference);
        }
        catch {
            throw new ServiceUnavailableException(`${this.provider.name} transfer status could not be checked; no new transfer was initiated`);
        }
        if (result.reference !== transfer.providerReference ||
            result.domain !== 'test' ||
            result.amount !== Number(transfer.payment.amountMinor) ||
            result.currency !== transfer.payment.currency)
            throw new ConflictException(`${this.provider.name} transfer verification did not match the recorded transfer`);
        if (result.status === 'success' || result.status === 'failed' || result.status === 'reversed')
            await this.applyTransferStatus(transfer.providerReference, result.status, result);
        else
            await this.markReconciliationRequired(transfer.id);
        return this.prisma.transfer.findUnique({
            where: { id: transfer.id },
            include: { payment: true, splitAllocation: true },
        });
    }
    async applyTransferStatus(reference, status, provider, transaction) {
        if (transaction)
            return this.applyTransferStatusInTransaction(transaction, reference, status, provider);
        return this.prisma.$transaction((tx) => this.applyTransferStatusInTransaction(tx, reference, status, provider));
    }
    async simulateMockTransferOutcome(userId, transferId, status) {
        if (this.provider.name !== 'MOCK' || !this.provider.simulateTransferOutcome)
            throw new NotFoundException('Demo transfer simulation is not enabled');
        const transfer = await this.prisma.transfer.findFirst({
            where: { id: transferId, splitExecution: { userId } },
            include: { payment: true },
        });
        if (!transfer)
            throw new NotFoundException('Transfer not found');
        if (transfer.payment.provider !== 'MOCK')
            throw new NotFoundException('Mock transfer not found');
        if (!transfer.providerReference ||
            (transfer.status !== TransferStatus.PROCESSING &&
                transfer.status !== TransferStatus.REQUIRES_RECONCILIATION))
            throw new ConflictException('Only an initiated pending demo transfer can be simulated');
        const result = await this.provider.simulateTransferOutcome({
            reference: transfer.providerReference,
            amountMinor: transfer.payment.amountMinor,
            currency: transfer.payment.currency,
        }, status);
        if (result.reference !== transfer.providerReference ||
            result.domain !== 'test' ||
            result.amount !== Number(transfer.payment.amountMinor) ||
            result.currency !== transfer.payment.currency ||
            result.status !== status)
            throw new ConflictException('Mock provider outcome did not match the recorded transfer');
        await this.applyTransferStatus(transfer.providerReference, status, result);
        return this.prisma.transfer.findUnique({
            where: { id: transfer.id },
            include: { payment: true, splitAllocation: true },
        });
    }
    async applyTransferStatusInTransaction(tx, reference, status, provider) {
        const locked = await tx.$queryRaw `SELECT "id" FROM "Transfer" WHERE "providerReference"=${reference} FOR UPDATE`;
        if (!locked.length)
            throw new NotFoundException('Transfer reference is unknown');
        const transfer = await tx.transfer.findUnique({
            where: { providerReference: reference },
            include: {
                payment: true,
                beneficiary: { include: { ledgerAccount: true } },
                splitExecution: true,
                splitAllocation: true,
            },
        });
        if (!transfer)
            throw new NotFoundException('Transfer reference is unknown');
        if (provider.reference !== reference ||
            provider.domain !== 'test' ||
            provider.amount !== Number(transfer.payment.amountMinor) ||
            provider.currency !== transfer.payment.currency)
            throw new ConflictException('Transfer webhook does not match the recorded payment');
        if ((transfer.status === TransferStatus.SUCCEEDED && status === 'success') ||
            (transfer.status === TransferStatus.FAILED && status === 'failed') ||
            (transfer.status === TransferStatus.REVERSED && status === 'reversed'))
            return transfer;
        if (transfer.status === TransferStatus.SUCCEEDED && status !== 'reversed')
            throw new ConflictException('A successful transfer can only transition to reversed');
        if (transfer.status === TransferStatus.FAILED || transfer.status === TransferStatus.REVERSED)
            throw new ConflictException('Terminal transfer status cannot be downgraded');
        if (transfer.status !== TransferStatus.PROCESSING &&
            transfer.status !== TransferStatus.REQUIRES_RECONCILIATION &&
            transfer.status !== TransferStatus.SUCCEEDED)
            throw new ConflictException('Transfer status transition requires reconciliation');
        const providerBalanceId = `sys_${transfer.payment.provider.toLowerCase()}_ngn`;
        const providerBalance = await tx.ledgerAccount.upsert({
            where: { id: providerBalanceId },
            create: {
                id: providerBalanceId,
                name: `${transfer.payment.provider} clearing balance NGN`,
                type: LedgerAccountType.PROVIDER_CLEARING,
                currency: transfer.payment.currency,
            },
            update: {},
        });
        const amount = transfer.payment.amountMinor;
        let settlement = null;
        if (status === 'success') {
            if (transfer.status === TransferStatus.SUCCEEDED)
                return transfer;
            if (!transfer.beneficiary.ledgerAccount)
                throw new ConflictException('Beneficiary clearing ledger account is missing');
            settlement = await this.ledger.postInTransaction(tx, {
                reference: `transfer:settle:${transfer.id}`,
                idempotencyKey: `transfer:settle:${transfer.id}`,
                description: `${transfer.payment.provider}-confirmed Beneficiary transfer settlement`,
                currency: transfer.payment.currency,
                splitExecutionId: transfer.splitExecutionId ?? undefined,
                entries: [
                    {
                        ledgerAccountId: transfer.beneficiary.ledgerAccount.id,
                        direction: LedgerDirection.DEBIT,
                        amountMinor: amount,
                    },
                    {
                        ledgerAccountId: providerBalance.id,
                        direction: LedgerDirection.CREDIT,
                        amountMinor: amount,
                    },
                ],
            });
        }
        else if (status === 'failed') {
            await this.reverseReservation(tx, transfer, amount);
        }
        else if (transfer.status === TransferStatus.SUCCEEDED) {
            settlement = await this.ledger.postInTransaction(tx, {
                reference: `transfer:reverse:${transfer.id}`,
                idempotencyKey: `transfer:reverse:${transfer.id}`,
                description: `${transfer.payment.provider}-confirmed reversed Beneficiary transfer returned to collection account`,
                currency: transfer.payment.currency,
                splitExecutionId: transfer.splitExecutionId ?? undefined,
                entries: [
                    {
                        ledgerAccountId: providerBalance.id,
                        direction: LedgerDirection.DEBIT,
                        amountMinor: amount,
                    },
                    {
                        ledgerAccountId: transfer.beneficiary.ledgerAccount.id,
                        direction: LedgerDirection.CREDIT,
                        amountMinor: amount,
                    },
                ],
            });
            await this.releaseReservation(tx, transfer, amount);
        }
        else
            await this.reverseReservation(tx, transfer, amount);
        const mapped = status === 'success'
            ? TransferStatus.SUCCEEDED
            : status === 'failed'
                ? TransferStatus.FAILED
                : TransferStatus.REVERSED;
        const paymentStatus = status === 'success'
            ? PaymentStatus.CONFIRMED
            : status === 'failed'
                ? PaymentStatus.FAILED
                : PaymentStatus.REVERSED;
        const allocationStatus = status === 'success'
            ? SplitAllocationStatus.COMPLETED
            : status === 'failed'
                ? SplitAllocationStatus.FAILED
                : SplitAllocationStatus.REVERSED;
        await tx.transfer.update({
            where: { id: transfer.id },
            data: {
                status: mapped,
                requiresReconciliation: false,
                lastReconciledAt: new Date(),
                ...(settlement ? { settlementLedgerTransactionId: settlement.id } : {}),
            },
        });
        await tx.payment.update({
            where: { id: transfer.paymentId },
            data: {
                status: paymentStatus,
                confirmedAt: status === 'success' ? new Date() : null,
            },
        });
        if (transfer.splitAllocationId)
            await tx.splitAllocation.update({
                where: { id: transfer.splitAllocationId },
                data: {
                    status: allocationStatus,
                    allocatedMinor: status === 'success' ? amount : BigInt(0),
                },
            });
        if (transfer.splitExecutionId) {
            const execution = await tx.splitExecution.findUniqueOrThrow({
                where: { id: transfer.splitExecutionId },
            });
            const reversingPriorSuccess = status === 'reversed' && transfer.status === TransferStatus.SUCCEEDED;
            const releasingReservation = status !== 'success' && transfer.status !== TransferStatus.SUCCEEDED;
            const allocated = execution.allocatedMinor -
                (reversingPriorSuccess || releasingReservation ? amount : BigInt(0));
            const remaining = execution.remainingMinor +
                (reversingPriorSuccess || releasingReservation ? amount : BigInt(0));
            await tx.splitExecution.update({
                where: { id: execution.id },
                data: {
                    allocatedMinor: allocated < 0 ? BigInt(0) : allocated,
                    remainingMinor: remaining,
                },
            });
            await this.finalizeExecutionIfReady(tx, execution.id);
        }
        return tx.transfer.findUniqueOrThrow({ where: { id: transfer.id } });
    }
    async getExecution(userId, id) {
        const execution = await this.prisma.splitExecution.findFirst({
            where: { id, userId },
            include: {
                salaryReceipt: { include: { payment: true } },
                allocations: {
                    include: { transfer: { include: { payment: true } } },
                    orderBy: { createdAt: 'asc' },
                },
            },
        });
        if (!execution)
            throw new NotFoundException('Split execution not found');
        return {
            id: execution.id,
            status: execution.status,
            trigger: execution.trigger,
            salaryAmountMinor: execution.salaryAmountMinor.toString(),
            allocatedMinor: execution.allocatedMinor.toString(),
            remainingMinor: execution.remainingMinor.toString(),
            currency: execution.currency,
            startedAt: execution.startedAt,
            completedAt: execution.completedAt,
            receipt: {
                id: execution.salaryReceipt.id,
                reference: execution.salaryReceipt.payment.metadata?.reference ?? null,
                confirmedAt: execution.salaryReceipt.confirmedAt,
            },
            allocations: execution.allocations.map((a) => ({
                id: a.id,
                ruleId: a.ruleId,
                destinationType: a.destinationType,
                destinationId: a.destinationId,
                destinationName: a.destinationName,
                method: a.method,
                requestedMinor: a.requestedMinor.toString(),
                allocatedMinor: a.allocatedMinor.toString(),
                status: a.status,
                reason: a.reason,
                transfer: a.transfer
                    ? {
                        id: a.transfer.id,
                        status: a.transfer.status,
                        reference: a.transfer.providerReference,
                    }
                    : null,
            })),
        };
    }
    async allocateInTransaction(tx, executionId, userId, salaryMinor, collectionLedgerId, trigger) {
        const rules = await tx.splitRule.findMany({
            where: { userId, isActive: true },
            include: {
                wallet: { include: { ledgerAccount: true } },
                beneficiary: { include: { ledgerAccount: true } },
            },
            orderBy: [{ priority: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }],
        });
        const eligible = (rule) => rule.wallet
            ? !rule.wallet.isArchived && rule.wallet.currency === 'NGN' && !!rule.wallet.ledgerAccount
            : !!rule.beneficiary &&
                !rule.beneficiary.isArchived &&
                rule.beneficiary.currency === 'NGN' &&
                !!rule.beneficiary.ledgerAccount &&
                !!rule.beneficiary.accountNumberCiphertext &&
                !!rule.beneficiary.bankCode;
        const calcRules = rules.filter(eligible).map((rule) => ({
            id: rule.id,
            priority: rule.priority,
            createdAt: rule.createdAt,
            method: rule.method,
            fixedMinor: rule.fixedMinor,
            percentageBps: rule.percentageBps,
        }));
        const result = calculateSplit(salaryMinor, calcRules);
        const byId = new Map(result.allocations.map((item) => [item.ruleId, item]));
        let allocated = BigInt(0);
        let skipped = false;
        let pending = false;
        for (const rule of rules) {
            const item = byId.get(rule.id);
            const destinationType = rule.walletId
                ? SplitDestinationType.WALLET
                : SplitDestinationType.BENEFICIARY;
            const destinationId = rule.walletId ?? rule.beneficiaryId;
            const destinationName = rule.wallet?.name ?? rule.beneficiary?.name ?? rule.name;
            if (!item || item.status === 'SKIPPED') {
                skipped = true;
                const requestedMinor = rule.fixedMinor ??
                    (rule.percentageBps
                        ? salaryMinor * BigInt(rule.percentageBps) + BigInt(5000)
                        : BigInt(0)) / BigInt(10000);
                await tx.splitAllocation.create({
                    data: {
                        splitExecutionId: executionId,
                        ruleId: rule.id,
                        destinationType,
                        destinationId,
                        destinationName,
                        method: rule.method,
                        requestedMinor,
                        status: SplitAllocationStatus.SKIPPED,
                        reason: item?.reason ?? 'DESTINATION_UNAVAILABLE',
                    },
                });
                continue;
            }
            const allocation = await tx.splitAllocation.create({
                data: {
                    splitExecutionId: executionId,
                    ruleId: rule.id,
                    destinationType,
                    destinationId,
                    destinationName,
                    method: rule.method,
                    requestedMinor: item.requestedMinor,
                    allocatedMinor: item.allocatedMinor,
                    status: destinationType === SplitDestinationType.WALLET
                        ? SplitAllocationStatus.COMPLETED
                        : SplitAllocationStatus.PENDING,
                },
            });
            if (destinationType === SplitDestinationType.WALLET) {
                const posting = await this.ledger.postInTransaction(tx, {
                    reference: `allocation:${allocation.id}`,
                    idempotencyKey: `allocation:${allocation.id}`,
                    description: `Wallet allocation: ${destinationName}`,
                    currency: 'NGN',
                    splitExecutionId: executionId,
                    entries: [
                        {
                            ledgerAccountId: collectionLedgerId,
                            direction: LedgerDirection.DEBIT,
                            amountMinor: item.allocatedMinor,
                        },
                        {
                            ledgerAccountId: rule.wallet.ledgerAccount.id,
                            direction: LedgerDirection.CREDIT,
                            amountMinor: item.allocatedMinor,
                        },
                    ],
                });
                await tx.splitAllocation.update({
                    where: { id: allocation.id },
                    data: { ledgerTransactionId: posting.id },
                });
            }
            else {
                const reference = `ps-${allocation.id}`;
                const payment = await tx.payment.create({
                    data: {
                        provider: this.provider.name,
                        kind: PaymentKind.BENEFICIARY_TRANSFER,
                        idempotencyKey: `transfer:${allocation.id}`,
                        amountMinor: item.allocatedMinor,
                        currency: 'NGN',
                        status: PaymentStatus.PENDING,
                        metadata: {
                            reference,
                            allocationId: allocation.id,
                            ...(this.provider.name === 'MOCK' ? { simulated: true, demo: true } : {}),
                        },
                    },
                });
                const transfer = await tx.transfer.create({
                    data: {
                        beneficiaryId: rule.beneficiaryId,
                        paymentId: payment.id,
                        splitExecutionId: executionId,
                        providerReference: reference,
                        status: TransferStatus.PENDING,
                        splitAllocationId: allocation.id,
                    },
                });
                const posting = await this.ledger.postInTransaction(tx, {
                    reference: `transfer:reserve:${transfer.id}`,
                    idempotencyKey: `transfer:reserve:${transfer.id}`,
                    description: `Reserve funds for Beneficiary transfer: ${destinationName}`,
                    currency: 'NGN',
                    splitExecutionId: executionId,
                    entries: [
                        {
                            ledgerAccountId: collectionLedgerId,
                            direction: LedgerDirection.DEBIT,
                            amountMinor: item.allocatedMinor,
                        },
                        {
                            ledgerAccountId: rule.beneficiary.ledgerAccount.id,
                            direction: LedgerDirection.CREDIT,
                            amountMinor: item.allocatedMinor,
                        },
                    ],
                });
                await tx.transfer.update({
                    where: { id: transfer.id },
                    data: { ledgerTransactionId: posting.id },
                });
                pending = true;
            }
            allocated += item.allocatedMinor;
        }
        await tx.splitExecution.update({
            where: { id: executionId },
            data: {
                allocatedMinor: allocated,
                remainingMinor: salaryMinor - allocated,
                trigger,
                status: pending
                    ? SplitExecutionStatus.PROCESSING
                    : skipped
                        ? SplitExecutionStatus.PARTIALLY_COMPLETED
                        : SplitExecutionStatus.COMPLETED,
                completedAt: pending ? null : new Date(),
            },
        });
    }
    async dispatchTransfer(id) {
        const transfer = await this.prisma.$transaction(async (tx) => {
            const claim = await tx.transfer.updateMany({
                where: { id, status: TransferStatus.PENDING },
                data: { status: TransferStatus.PROCESSING },
            });
            if (!claim.count)
                return null;
            const item = await tx.transfer.findUnique({
                where: { id },
                include: { payment: true, beneficiary: true },
            });
            if (!item)
                return null;
            if (item.splitAllocationId)
                await tx.splitAllocation.update({
                    where: { id: item.splitAllocationId },
                    data: { status: SplitAllocationStatus.PROCESSING },
                });
            return item;
        });
        if (!transfer)
            return;
        try {
            let recipientCode = transfer.beneficiary.providerRecipientCode;
            if (this.provider.name === 'MOCK') {
                recipientCode = 'mock-demo-recipient';
            }
            else if (!recipientCode) {
                const recipient = await this.provider.createTransferRecipient({
                    name: transfer.beneficiary.accountName ?? transfer.beneficiary.name,
                    accountNumber: decryptPayoutAccount(transfer.beneficiary.accountNumberCiphertext),
                    bankCode: transfer.beneficiary.bankCode,
                    currency: transfer.beneficiary.currency,
                });
                recipientCode = recipient.recipient_code;
                await this.prisma.beneficiary.updateMany({
                    where: { id: transfer.beneficiaryId, providerRecipientCode: null },
                    data: { providerRecipientCode: recipientCode },
                });
                recipientCode = (await this.prisma.beneficiary.findUniqueOrThrow({
                    where: { id: transfer.beneficiaryId },
                    select: { providerRecipientCode: true },
                })).providerRecipientCode;
            }
            const result = await this.provider.initiateTransfer({
                amountMinor: transfer.payment.amountMinor,
                recipientCode,
                reference: transfer.providerReference,
                reason: `PaySplit allocation ${transfer.splitAllocationId}`,
            });
            if (result.reference !== transfer.providerReference ||
                result.amount !== Number(transfer.payment.amountMinor) ||
                result.currency !== transfer.payment.currency ||
                result.domain !== 'test')
                throw new Error('Paystack accepted transfer with mismatched test details');
            await this.prisma.transfer.update({
                where: { id },
                data: { providerTransferId: result.transfer_code ?? String(result.id) },
            });
        }
        catch (error) {
            if (error instanceof PaystackHttpError && error.statusCode >= 400 && error.statusCode < 500) {
                await this.recordRejectedTransfer(id, error.statusCode);
                return;
            }
            await this.markReconciliationRequired(id);
        }
    }
    async markReconciliationRequired(id) {
        await this.prisma.$transaction(async (tx) => {
            const claim = await tx.transfer.updateMany({
                where: {
                    id,
                    status: {
                        in: [TransferStatus.PROCESSING, TransferStatus.REQUIRES_RECONCILIATION],
                    },
                },
                data: {
                    status: TransferStatus.REQUIRES_RECONCILIATION,
                    requiresReconciliation: true,
                },
            });
            if (!claim.count)
                return;
            const transfer = await tx.transfer.findUnique({ where: { id } });
            if (transfer?.splitAllocationId)
                await tx.splitAllocation.update({
                    where: { id: transfer.splitAllocationId },
                    data: { status: SplitAllocationStatus.REQUIRES_RECONCILIATION },
                });
        });
    }
    async reverseReservation(tx, transfer, amount) {
        await this.releaseReservation(tx, transfer, amount);
    }
    async releaseReservation(tx, transfer, amount) {
        if (!transfer.beneficiary.ledgerAccount)
            throw new ConflictException('Beneficiary clearing ledger account is missing');
        const collection = await tx.collectionAccount.findFirst({
            where: { userId: transfer.splitExecution.userId },
            include: { ledgerAccount: true },
        });
        if (!collection?.ledgerAccount)
            throw new ConflictException('Collection ledger account is missing');
        await this.ledger.postInTransaction(tx, {
            reference: `transfer:release:${transfer.id}`,
            idempotencyKey: `transfer:release:${transfer.id}`,
            description: 'Release reserved funds after failed or reversed transfer',
            currency: transfer.payment.currency,
            splitExecutionId: transfer.splitExecutionId ?? undefined,
            entries: [
                {
                    ledgerAccountId: transfer.beneficiary.ledgerAccount.id,
                    direction: LedgerDirection.DEBIT,
                    amountMinor: amount,
                },
                {
                    ledgerAccountId: collection.ledgerAccount.id,
                    direction: LedgerDirection.CREDIT,
                    amountMinor: amount,
                },
            ],
        });
    }
    async recordRejectedTransfer(id, statusCode) {
        await this.prisma.$transaction(async (tx) => {
            const transfer = await tx.transfer.findUnique({
                where: { id },
                include: {
                    payment: true,
                    beneficiary: { include: { ledgerAccount: true } },
                    splitExecution: true,
                    splitAllocation: true,
                },
            });
            if (!transfer || transfer.status !== TransferStatus.PROCESSING)
                return;
            const claim = await tx.transfer.updateMany({
                where: { id, status: TransferStatus.PROCESSING },
                data: { status: TransferStatus.FAILED },
            });
            if (!claim.count)
                return;
            await this.reverseReservation(tx, transfer, transfer.payment.amountMinor);
            await tx.transfer.update({
                where: { id },
                data: { status: TransferStatus.FAILED, requiresReconciliation: false },
            });
            await tx.payment.update({
                where: { id: transfer.paymentId },
                data: {
                    status: PaymentStatus.FAILED,
                    metadata: {
                        errorCode: 'PAYSTACK_REJECTED',
                        providerStatusCode: statusCode,
                    },
                },
            });
            if (transfer.splitAllocationId)
                await tx.splitAllocation.update({
                    where: { id: transfer.splitAllocationId },
                    data: {
                        status: SplitAllocationStatus.FAILED,
                        allocatedMinor: BigInt(0),
                        reason: 'PAYSTACK_REJECTED',
                    },
                });
            if (transfer.splitExecutionId) {
                await tx.splitExecution.update({
                    where: { id: transfer.splitExecutionId },
                    data: {
                        allocatedMinor: { decrement: transfer.payment.amountMinor },
                        remainingMinor: { increment: transfer.payment.amountMinor },
                    },
                });
                await this.finalizeExecutionIfReady(tx, transfer.splitExecutionId);
            }
        });
    }
    async finalizeExecutionIfReady(tx, id) {
        const allocations = await tx.splitAllocation.findMany({
            where: { splitExecutionId: id },
            select: { status: true },
        });
        const pending = allocations.some((a) => a.status === SplitAllocationStatus.PENDING ||
            a.status === SplitAllocationStatus.PROCESSING ||
            a.status === SplitAllocationStatus.REQUIRES_RECONCILIATION);
        if (pending)
            return;
        const partial = allocations.some((a) => a.status === SplitAllocationStatus.SKIPPED ||
            a.status === SplitAllocationStatus.FAILED ||
            a.status === SplitAllocationStatus.REVERSED);
        await tx.splitExecution.update({
            where: { id },
            data: {
                status: partial ? SplitExecutionStatus.PARTIALLY_COMPLETED : SplitExecutionStatus.COMPLETED,
                completedAt: new Date(),
            },
        });
    }
};
SplitExecutionService = __decorate([
    Injectable(),
    __param(2, Inject(PAYMENT_PROVIDER)),
    __metadata("design:paramtypes", [PrismaService,
        LedgerService, Object])
], SplitExecutionService);
export { SplitExecutionService };
//# sourceMappingURL=split-execution.service.js.map