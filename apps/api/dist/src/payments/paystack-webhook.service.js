var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, Injectable, ServiceUnavailableException, UnauthorizedException, } from '@nestjs/common';
import { createHash } from 'node:crypto';
import { Prisma } from '../../generated/prisma/client.js';
import { KycStatus, WebhookStatus } from '../../generated/prisma/enums.js';
import { decryptPayoutAccount } from '../beneficiaries/payout-crypto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CollectionAccountsService } from './collection-accounts.service.js';
import { PaystackClient } from './paystack.client.js';
import { SplitExecutionService } from './split-execution.service.js';
import { verifyPaystackSignature } from './paystack-signature.js';
import { NotificationsService } from '../notifications/notifications.service.js';
let PaystackWebhookService = class PaystackWebhookService {
    prisma;
    paystack;
    collectionAccounts;
    execution;
    notifications;
    constructor(prisma, paystack, collectionAccounts, execution, notifications) {
        this.prisma = prisma;
        this.paystack = paystack;
        this.collectionAccounts = collectionAccounts;
        this.execution = execution;
        this.notifications = notifications;
    }
    async handle(rawBody, signature) {
        const secretKey = process.env.PAYSTACK_SECRET_KEY;
        if (process.env.PAYSTACK_MODE !== 'test' || !secretKey?.startsWith('sk_test_'))
            throw new ServiceUnavailableException('Paystack test webhook verification is not configured');
        if (!verifyPaystackSignature(rawBody, signature, {
            webhookSecret: process.env.PAYSTACK_WEBHOOK_SECRET,
            secretKey,
        }))
            throw new UnauthorizedException('Invalid Paystack webhook signature');
        let event;
        try {
            event = JSON.parse(rawBody.toString('utf8'));
        }
        catch {
            throw new BadRequestException('Webhook body must be valid JSON');
        }
        if (typeof event.event !== 'string' || !event.data || typeof event.data !== 'object')
            throw new BadRequestException('Webhook event is malformed');
        const data = event.data;
        const providerEventId = this.eventId(event.event, data, rawBody);
        const sanitized = {
            event: event.event,
            providerEventId,
            reference: this.stringFrom(data.reference),
            amount: typeof data.amount === 'number' && Number.isSafeInteger(data.amount) ? data.amount : null,
            currency: this.stringFrom(data.currency),
            providerDataId: this.providerId(data.id),
        };
        let salary = null;
        let assignment = null;
        let transferStatus = null;
        if (event.event === 'charge.success')
            salary = await this.verifySalary(data, providerEventId);
        else if (event.event === 'dedicatedaccount.assign.success' ||
            event.event === 'dedicatedaccount.assign.failed') {
            const customer = this.stringFrom(data.customer_code) ??
                this.stringFrom(data.customer?.customer_code);
            if (!customer)
                return this.recordIgnored(event.event, providerEventId, sanitized, 'MISSING_CUSTOMER_CODE');
            const fetched = await this.collectionAccounts.assignmentData(customer);
            if (!fetched)
                return this.recordIgnored(event.event, providerEventId, sanitized, 'UNKNOWN_COLLECTION_ACCOUNT');
            assignment = { accountId: fetched.accountId, dva: fetched.dva };
        }
        else if (event.event === 'transfer.success')
            transferStatus = 'success';
        else if (event.event === 'transfer.failed')
            transferStatus = 'failed';
        else if (event.event === 'transfer.reversed')
            transferStatus = 'reversed';
        else
            return this.recordIgnored(event.event, providerEventId, sanitized, 'UNSUPPORTED_EVENT');
        const reference = typeof data.reference === 'string' ? data.reference : null;
        let verifiedTransfer = null;
        if (transferStatus) {
            if (!reference)
                return this.recordIgnored(event.event, providerEventId, sanitized, 'MISSING_TRANSFER_REFERENCE');
            const status = this.stringFrom(data.status) ?? '';
            const expected = transferStatus === 'success'
                ? 'success'
                : transferStatus === 'failed'
                    ? 'failed'
                    : 'reversed';
            if (status !== expected)
                return this.recordIgnored(event.event, providerEventId, sanitized, 'TRANSFER_STATUS_MISMATCH');
            verifiedTransfer = {
                id: typeof data.id === 'number' && Number.isSafeInteger(data.id) ? data.id : 0,
                reference,
                status: transferStatus,
                amount: typeof data.amount === 'number' ? data.amount : Number.NaN,
                currency: this.stringFrom(data.currency) ?? '',
                domain: this.stringFrom(data.domain) ?? '',
            };
        }
        try {
            const outcome = await this.prisma.$transaction(async (tx) => {
                await tx.webhookEvent.create({
                    data: {
                        provider: 'PAYSTACK',
                        providerEventId,
                        eventType: event.event,
                        status: WebhookStatus.RECEIVED,
                        payload: sanitized,
                    },
                });
                if (salary) {
                    const account = await tx.collectionAccount.findFirst({
                        where: {
                            id: salary.accountId,
                            userId: salary.userId,
                            provider: 'PAYSTACK',
                            status: 'ACTIVE',
                        },
                    });
                    if (!account)
                        throw new Error('Collection account changed while salary webhook was being processed');
                    const latestKyc = await tx.kYCVerification.findFirst({
                        where: { userId: salary.userId },
                        orderBy: { createdAt: 'desc' },
                        select: { status: true },
                    });
                    const approved = latestKyc?.status === KycStatus.APPROVED;
                    const executionId = await this.execution.recordVerifiedSalary(tx, {
                        userId: salary.userId,
                        collectionAccountId: salary.accountId,
                        providerPaymentId: salary.providerPaymentId,
                        reference: salary.reference,
                        providerEventId: salary.providerEventId,
                        amountMinor: salary.amountMinor,
                        currency: salary.currency,
                        confirmedAt: salary.confirmedAt,
                    });
                    await tx.webhookEvent.update({
                        where: {
                            provider_providerEventId: {
                                provider: 'PAYSTACK',
                                providerEventId,
                            },
                        },
                        data: { status: WebhookStatus.PROCESSED, processedAt: new Date() },
                    });
                    return {
                        kind: 'salary',
                        executionId,
                        userId: salary.userId,
                        blocked: !approved,
                    };
                }
                if (assignment) {
                    const success = event.event === 'dedicatedaccount.assign.success';
                    await this.collectionAccounts.applyAssignmentInTransaction(tx, assignment.accountId, assignment.dva ?? null, success);
                    await tx.webhookEvent.update({
                        where: {
                            provider_providerEventId: {
                                provider: 'PAYSTACK',
                                providerEventId,
                            },
                        },
                        data: { status: WebhookStatus.PROCESSED, processedAt: new Date() },
                    });
                    return { kind: 'assignment' };
                }
                if (verifiedTransfer && reference && transferStatus) {
                    const updated = await this.execution.applyTransferStatus(reference, transferStatus, verifiedTransfer, tx);
                    await tx.webhookEvent.update({
                        where: {
                            provider_providerEventId: {
                                provider: 'PAYSTACK',
                                providerEventId,
                            },
                        },
                        data: { status: WebhookStatus.PROCESSED, processedAt: new Date() },
                    });
                    return { kind: 'transfer', transferId: updated.id };
                }
                await tx.webhookEvent.update({
                    where: {
                        provider_providerEventId: { provider: 'PAYSTACK', providerEventId },
                    },
                    data: { status: WebhookStatus.IGNORED, processedAt: new Date() },
                });
                return { kind: 'ignored' };
            });
            if (outcome.kind === 'salary') {
                await this.execution.dispatchPendingTransfers(outcome.executionId);
                await this.notifications.record(outcome.userId, 'SALARY_RECEIVED', 'Salary received', outcome.blocked
                    ? 'Your salary was confirmed. Approve identity verification before running split rules.'
                    : 'Your salary was confirmed. Split allocations are recorded; Beneficiary payouts may still be pending.');
            }
            if (outcome.kind === 'transfer') {
                const transfer = await this.prisma.transfer.findUnique({
                    where: { id: outcome.transferId },
                    include: { splitExecution: { select: { userId: true } } },
                });
                if (transfer?.splitExecution)
                    await this.notifications.record(transfer.splitExecution.userId, `TRANSFER_${transfer.status}`, transfer.status === 'SUCCEEDED'
                        ? 'Beneficiary transfer successful'
                        : `Beneficiary transfer ${transfer.status.toLowerCase()}`, `Transfer ${transfer.providerReference} is ${transfer.status.toLowerCase()}.`);
            }
            return { accepted: true, duplicate: false, ...outcome };
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
                return { accepted: true, duplicate: true };
            throw error;
        }
    }
    async verifySalary(data, providerEventId) {
        const reference = this.stringFrom(data.reference);
        if (!reference)
            throw new BadRequestException('Salary event does not contain a payment reference');
        const transaction = await this.paystack.verifyTransaction(reference);
        const receiverAccount = this.stringFrom(transaction.authorization?.receiver_bank_account_number) ??
            this.stringFrom(data.authorization?.receiver_bank_account_number);
        const accountNumber = receiverAccount?.replace(/\s/g, '');
        const amount = transaction.amount;
        const eventAmount = Number(data.amount);
        if (transaction.status !== 'success' ||
            transaction.domain !== 'test' ||
            transaction.reference !== reference ||
            transaction.currency !== 'NGN' ||
            transaction.channel !== 'dedicated_nuban' ||
            !Number.isSafeInteger(amount) ||
            amount <= 0 ||
            eventAmount !== amount ||
            !accountNumber)
            return null;
        const candidates = await this.prisma.collectionAccount.findMany({
            where: {
                provider: 'PAYSTACK',
                status: 'ACTIVE',
                isActive: true,
                currency: 'NGN',
            },
            select: {
                id: true,
                userId: true,
                accountNumberCiphertext: true,
                providerCustomerCode: true,
            },
        });
        const account = candidates.find((candidate) => candidate.accountNumberCiphertext &&
            decryptPayoutAccount(candidate.accountNumberCiphertext) === accountNumber);
        if (!account)
            return null;
        const customerCode = transaction.customer?.customer_code;
        if (customerCode && account.providerCustomerCode !== customerCode)
            return null;
        const providerId = String(transaction.id);
        if (!/^\d+$/.test(providerId))
            return null;
        const confirmedAt = transaction.paid_at ? new Date(transaction.paid_at) : new Date();
        if (!Number.isFinite(confirmedAt.getTime()))
            return null;
        return {
            accountId: account.id,
            userId: account.userId,
            providerEventId,
            providerPaymentId: providerId,
            reference,
            amountMinor: BigInt(amount),
            currency: 'NGN',
            confirmedAt,
        };
    }
    async recordIgnored(eventType, providerEventId, payload, reason) {
        try {
            await this.prisma.webhookEvent.create({
                data: {
                    provider: 'PAYSTACK',
                    providerEventId,
                    eventType,
                    status: WebhookStatus.IGNORED,
                    errorCode: reason,
                    payload,
                },
            });
            return { accepted: true, duplicate: false, ignored: true, reason };
        }
        catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
                return { accepted: true, duplicate: true };
            throw error;
        }
    }
    eventId(event, data, rawBody) {
        const id = this.providerId(data.id);
        const reference = this.stringFrom(data.reference) ??
            this.stringFrom(data.customer_code) ??
            this.stringFrom(data.customer?.customer_code);
        return `${event}:${id ?? reference ?? createHash('sha256').update(rawBody).digest('hex')}`.slice(0, 255);
    }
    stringFrom(value) {
        return typeof value === 'string' && value.trim() ? value.trim() : null;
    }
    providerId(value) {
        return typeof value === 'string' || (typeof value === 'number' && Number.isSafeInteger(value))
            ? String(value)
            : null;
    }
};
PaystackWebhookService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        PaystackClient,
        CollectionAccountsService,
        SplitExecutionService,
        NotificationsService])
], PaystackWebhookService);
export { PaystackWebhookService };
//# sourceMappingURL=paystack-webhook.service.js.map