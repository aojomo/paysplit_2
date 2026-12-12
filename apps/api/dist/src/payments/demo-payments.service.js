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
import { ConflictException, Inject, Injectable, NotFoundException, UnprocessableEntityException, } from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { CollectionAccountStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PAYMENT_PROVIDER } from './payment-provider.js';
import { SplitExecutionService } from './split-execution.service.js';
export const MAX_DEMO_SALARY_MINOR = 500000000n;
let DemoPaymentsService = class DemoPaymentsService {
    prisma;
    execution;
    provider;
    constructor(prisma, execution, provider) {
        this.prisma = prisma;
        this.execution = execution;
        this.provider = provider;
    }
    status() {
        return {
            enabled: this.provider.name === 'MOCK',
            provider: this.provider.name,
            maxSalaryAmountMinor: MAX_DEMO_SALARY_MINOR.toString(),
        };
    }
    async createSalaryPayment(userId, amountMinor, requestKey) {
        if (this.provider.name !== 'MOCK' || !this.provider.createSimulatedSalaryPayment)
            throw new NotFoundException('Demo payments are not enabled');
        if (amountMinor <= 0n || amountMinor > MAX_DEMO_SALARY_MINOR)
            throw new UnprocessableEntityException('Demo salary must be between 1 and 500,000,000 kobo');
        const account = await this.prisma.collectionAccount.findFirst({
            where: {
                userId,
                provider: 'MOCK',
                status: CollectionAccountStatus.ACTIVE,
                isActive: true,
            },
            select: { id: true },
        });
        if (!account)
            throw new ConflictException('Create your PaySplit Demo Account before simulating salary');
        const idempotencyKey = `mock-in:${userId}:${requestKey}`;
        const existing = await this.findExisting(idempotencyKey);
        if (existing)
            return this.returnExisting(existing, userId, account.id, amountMinor);
        const payment = this.provider.createSimulatedSalaryPayment(amountMinor);
        try {
            const executionId = await this.prisma.$transaction((tx) => this.execution.recordVerifiedSalary(tx, {
                userId,
                collectionAccountId: account.id,
                providerPaymentId: payment.providerPaymentId,
                reference: payment.reference,
                providerEventId: payment.providerEventId,
                amountMinor: payment.amountMinor,
                currency: payment.currency,
                confirmedAt: payment.confirmedAt,
                provider: 'MOCK',
                idempotencyKey,
                trigger: 'MOCK_DEMO',
            }));
            await this.execution.dispatchPendingTransfers(executionId);
            return this.execution.getExecution(userId, executionId);
        }
        catch (error) {
            if (!this.isIdempotencyConflict(error))
                throw error;
            const raced = await this.findExisting(idempotencyKey);
            if (!raced)
                throw error;
            return this.returnExisting(raced, userId, account.id, amountMinor);
        }
    }
    simulateTransferOutcome(userId, transferId, status) {
        if (this.provider.name !== 'MOCK')
            throw new NotFoundException('Demo transfers are not enabled');
        return this.execution.simulateMockTransferOutcome(userId, transferId, status);
    }
    async findExisting(idempotencyKey) {
        return this.prisma.payment.findUnique({
            where: { idempotencyKey },
            include: { salaryReceipt: { include: { splitExecution: true } } },
        });
    }
    async returnExisting(payment, userId, accountId, amountMinor) {
        const receipt = payment.salaryReceipt;
        if (payment.provider !== 'MOCK' ||
            !receipt ||
            receipt.userId !== userId ||
            receipt.collectionAccountId !== accountId ||
            receipt.amountMinor !== amountMinor)
            throw new ConflictException('Idempotency key was already used for another demo payment');
        if (!receipt.splitExecution)
            throw new ConflictException('The original demo payment is still being processed');
        await this.execution.dispatchPendingTransfers(receipt.splitExecution.id);
        return this.execution.getExecution(userId, receipt.splitExecution.id);
    }
    isIdempotencyConflict(error) {
        return (error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2002' &&
            JSON.stringify(error.meta?.target ?? '')
                .toLowerCase()
                .includes('idempotencykey'));
    }
};
DemoPaymentsService = __decorate([
    Injectable(),
    __param(2, Inject(PAYMENT_PROVIDER)),
    __metadata("design:paramtypes", [PrismaService,
        SplitExecutionService, Object])
], DemoPaymentsService);
export { DemoPaymentsService };
//# sourceMappingURL=demo-payments.service.js.map