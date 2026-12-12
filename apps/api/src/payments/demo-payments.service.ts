import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { CollectionAccountStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PAYMENT_PROVIDER, type PaymentProvider } from './payment-provider.js';
import { SplitExecutionService } from './split-execution.service.js';

export const MAX_DEMO_SALARY_MINOR = 500_000_000n;

@Injectable()
export class DemoPaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly execution: SplitExecutionService,
    @Inject(PAYMENT_PROVIDER) private readonly provider: PaymentProvider,
  ) {}

  status() {
    return {
      enabled: this.provider.name === 'MOCK',
      provider: this.provider.name,
      maxSalaryAmountMinor: MAX_DEMO_SALARY_MINOR.toString(),
    };
  }

  async createSalaryPayment(userId: string, amountMinor: bigint, requestKey: string) {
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
    if (existing) return this.returnExisting(existing, userId, account.id, amountMinor);

    const payment = this.provider.createSimulatedSalaryPayment(amountMinor);
    try {
      const executionId = await this.prisma.$transaction((tx) =>
        this.execution.recordVerifiedSalary(tx, {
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
        }),
      );
      await this.execution.dispatchPendingTransfers(executionId);
      return this.execution.getExecution(userId, executionId);
    } catch (error) {
      if (!this.isIdempotencyConflict(error)) throw error;
      const raced = await this.findExisting(idempotencyKey);
      if (!raced) throw error;
      return this.returnExisting(raced, userId, account.id, amountMinor);
    }
  }

  simulateTransferOutcome(userId: string, transferId: string, status: 'success' | 'failed') {
    if (this.provider.name !== 'MOCK')
      throw new NotFoundException('Demo transfers are not enabled');
    return this.execution.simulateMockTransferOutcome(userId, transferId, status);
  }

  private async findExisting(idempotencyKey: string) {
    return this.prisma.payment.findUnique({
      where: { idempotencyKey },
      include: { salaryReceipt: { include: { splitExecution: true } } },
    });
  }

  private async returnExisting(
    payment: NonNullable<Awaited<ReturnType<DemoPaymentsService['findExisting']>>>,
    userId: string,
    accountId: string,
    amountMinor: bigint,
  ) {
    const receipt = payment.salaryReceipt;
    if (
      payment.provider !== 'MOCK' ||
      !receipt ||
      receipt.userId !== userId ||
      receipt.collectionAccountId !== accountId ||
      receipt.amountMinor !== amountMinor
    )
      throw new ConflictException('Idempotency key was already used for another demo payment');
    if (!receipt.splitExecution)
      throw new ConflictException('The original demo payment is still being processed');
    await this.execution.dispatchPendingTransfers(receipt.splitExecution.id);
    return this.execution.getExecution(userId, receipt.splitExecution.id);
  }

  private isIdempotencyConflict(error: unknown) {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002' &&
      JSON.stringify(error.meta?.target ?? '')
        .toLowerCase()
        .includes('idempotencykey')
    );
  }
}
