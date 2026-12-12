import {
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { createHash } from 'node:crypto';
import { Prisma } from '../../generated/prisma/client.js';
import { KycStatus, WebhookStatus } from '../../generated/prisma/enums.js';
import { decryptPayoutAccount } from '../beneficiaries/payout-crypto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CollectionAccountsService } from './collection-accounts.service.js';
import { PaystackClient, type PaystackTransfer } from './paystack.client.js';
import { SplitExecutionService } from './split-execution.service.js';
import { verifyPaystackSignature } from './paystack-signature.js';
import { NotificationsService } from '../notifications/notifications.service.js';

type PaystackEvent = { event?: string; data?: Record<string, unknown> };
type IncomingSalary = {
  accountId: string;
  userId: string;
  providerEventId: string;
  providerPaymentId: string;
  reference: string;
  amountMinor: bigint;
  currency: 'NGN';
  confirmedAt: Date;
};

@Injectable()
export class PaystackWebhookService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly paystack: PaystackClient,
    private readonly collectionAccounts: CollectionAccountsService,
    private readonly execution: SplitExecutionService,
    private readonly notifications: NotificationsService,
  ) {}

  async handle(rawBody: Buffer, signature: { modern?: string; legacy?: string }) {
    const secretKey = process.env.PAYSTACK_SECRET_KEY;
    if (process.env.PAYSTACK_MODE !== 'test' || !secretKey?.startsWith('sk_test_'))
      throw new ServiceUnavailableException('Paystack test webhook verification is not configured');
    if (
      !verifyPaystackSignature(rawBody, signature, {
        webhookSecret: process.env.PAYSTACK_WEBHOOK_SECRET,
        secretKey,
      })
    )
      throw new UnauthorizedException('Invalid Paystack webhook signature');
    let event: PaystackEvent;
    try {
      event = JSON.parse(rawBody.toString('utf8')) as PaystackEvent;
    } catch {
      throw new BadRequestException('Webhook body must be valid JSON');
    }
    if (typeof event.event !== 'string' || !event.data || typeof event.data !== 'object')
      throw new BadRequestException('Webhook event is malformed');
    const data = event.data;
    const providerEventId = this.eventId(event.event, data, rawBody);
    const sanitized: Prisma.InputJsonObject = {
      event: event.event,
      providerEventId,
      reference: this.stringFrom(data.reference),
      amount:
        typeof data.amount === 'number' && Number.isSafeInteger(data.amount) ? data.amount : null,
      currency: this.stringFrom(data.currency),
      providerDataId: this.providerId(data.id),
    };

    let salary: IncomingSalary | null = null;
    let assignment: {
      accountId: string;
      dva: Awaited<ReturnType<PaystackClient['fetchCustomer']>>['dedicated_account'];
    } | null = null;
    let transferStatus: 'success' | 'failed' | 'reversed' | null = null;
    // Provider verification happens before the database transaction so network latency holds no DB locks.
    if (event.event === 'charge.success') salary = await this.verifySalary(data, providerEventId);
    else if (
      event.event === 'dedicatedaccount.assign.success' ||
      event.event === 'dedicatedaccount.assign.failed'
    ) {
      const customer =
        this.stringFrom(data.customer_code) ??
        this.stringFrom((data.customer as Record<string, unknown> | undefined)?.customer_code);
      if (!customer)
        return this.recordIgnored(event.event, providerEventId, sanitized, 'MISSING_CUSTOMER_CODE');
      const fetched = await this.collectionAccounts.assignmentData(customer);
      if (!fetched)
        return this.recordIgnored(
          event.event,
          providerEventId,
          sanitized,
          'UNKNOWN_COLLECTION_ACCOUNT',
        );
      assignment = { accountId: fetched.accountId, dva: fetched.dva };
    } else if (event.event === 'transfer.success') transferStatus = 'success';
    else if (event.event === 'transfer.failed') transferStatus = 'failed';
    else if (event.event === 'transfer.reversed') transferStatus = 'reversed';
    else return this.recordIgnored(event.event, providerEventId, sanitized, 'UNSUPPORTED_EVENT');

    const reference = typeof data.reference === 'string' ? data.reference : null;
    let verifiedTransfer: PaystackTransfer | null = null;
    if (transferStatus) {
      if (!reference)
        return this.recordIgnored(
          event.event,
          providerEventId,
          sanitized,
          'MISSING_TRANSFER_REFERENCE',
        );
      const status = this.stringFrom(data.status) ?? '';
      const expected =
        transferStatus === 'success'
          ? 'success'
          : transferStatus === 'failed'
            ? 'failed'
            : 'reversed';
      if (status !== expected)
        return this.recordIgnored(
          event.event,
          providerEventId,
          sanitized,
          'TRANSFER_STATUS_MISMATCH',
        );
      verifiedTransfer = {
        id: typeof data.id === 'number' && Number.isSafeInteger(data.id) ? data.id : 0,
        reference,
        status: transferStatus,
        amount: typeof data.amount === 'number' ? data.amount : Number.NaN,
        currency: this.stringFrom(data.currency) ?? '',
        domain: this.stringFrom(data.domain) ?? '',
      };
    }

    // Event identity and receipt uniqueness make a redelivery a no-op after the first commit.
    try {
      const outcome = await this.prisma.$transaction(async (tx) => {
        await tx.webhookEvent.create({
          data: {
            provider: 'PAYSTACK',
            providerEventId,
            eventType: event.event!,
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
            kind: 'salary' as const,
            executionId,
            userId: salary.userId,
            blocked: !approved,
          };
        }
        if (assignment) {
          const success = event.event === 'dedicatedaccount.assign.success';
          await this.collectionAccounts.applyAssignmentInTransaction(
            tx,
            assignment.accountId,
            assignment.dva ?? null,
            success,
          );
          await tx.webhookEvent.update({
            where: {
              provider_providerEventId: {
                provider: 'PAYSTACK',
                providerEventId,
              },
            },
            data: { status: WebhookStatus.PROCESSED, processedAt: new Date() },
          });
          return { kind: 'assignment' as const };
        }
        if (verifiedTransfer && reference && transferStatus) {
          const updated = await this.execution.applyTransferStatus(
            reference,
            transferStatus,
            verifiedTransfer,
            tx,
          );
          await tx.webhookEvent.update({
            where: {
              provider_providerEventId: {
                provider: 'PAYSTACK',
                providerEventId,
              },
            },
            data: { status: WebhookStatus.PROCESSED, processedAt: new Date() },
          });
          return { kind: 'transfer' as const, transferId: updated.id };
        }
        await tx.webhookEvent.update({
          where: {
            provider_providerEventId: { provider: 'PAYSTACK', providerEventId },
          },
          data: { status: WebhookStatus.IGNORED, processedAt: new Date() },
        });
        return { kind: 'ignored' as const };
      });
      if (outcome.kind === 'salary') {
        await this.execution.dispatchPendingTransfers(outcome.executionId);
        await this.notifications.record(
          outcome.userId,
          'SALARY_RECEIVED',
          'Salary received',
          outcome.blocked
            ? 'Your salary was confirmed. Approve identity verification before running split rules.'
            : 'Your salary was confirmed. Split allocations are recorded; Beneficiary payouts may still be pending.',
        );
      }
      if (outcome.kind === 'transfer') {
        const transfer = await this.prisma.transfer.findUnique({
          where: { id: outcome.transferId },
          include: { splitExecution: { select: { userId: true } } },
        });
        if (transfer?.splitExecution)
          await this.notifications.record(
            transfer.splitExecution.userId,
            `TRANSFER_${transfer.status}`,
            transfer.status === 'SUCCEEDED'
              ? 'Beneficiary transfer successful'
              : `Beneficiary transfer ${transfer.status.toLowerCase()}`,
            `Transfer ${transfer.providerReference} is ${transfer.status.toLowerCase()}.`,
          );
      }
      return { accepted: true, duplicate: false, ...outcome };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
        return { accepted: true, duplicate: true };
      throw error;
    }
  }

  private async verifySalary(
    data: Record<string, unknown>,
    providerEventId: string,
  ): Promise<IncomingSalary | null> {
    const reference = this.stringFrom(data.reference);
    if (!reference)
      throw new BadRequestException('Salary event does not contain a payment reference');
    const transaction = await this.paystack.verifyTransaction(reference);
    const receiverAccount =
      this.stringFrom(transaction.authorization?.receiver_bank_account_number) ??
      this.stringFrom(
        (data.authorization as Record<string, unknown> | undefined)?.receiver_bank_account_number,
      );
    const accountNumber = receiverAccount?.replace(/\s/g, '');
    const amount = transaction.amount;
    const eventAmount = Number(data.amount);
    if (
      transaction.status !== 'success' ||
      transaction.domain !== 'test' ||
      transaction.reference !== reference ||
      transaction.currency !== 'NGN' ||
      transaction.channel !== 'dedicated_nuban' ||
      !Number.isSafeInteger(amount) ||
      amount <= 0 ||
      eventAmount !== amount ||
      !accountNumber
    )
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
    const account = candidates.find(
      (candidate) =>
        candidate.accountNumberCiphertext &&
        decryptPayoutAccount(candidate.accountNumberCiphertext) === accountNumber,
    );
    if (!account) return null;
    const customerCode = transaction.customer?.customer_code;
    if (customerCode && account.providerCustomerCode !== customerCode) return null;
    const providerId = String(transaction.id);
    if (!/^\d+$/.test(providerId)) return null;
    const confirmedAt = transaction.paid_at ? new Date(transaction.paid_at) : new Date();
    if (!Number.isFinite(confirmedAt.getTime())) return null;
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

  private async recordIgnored(
    eventType: string,
    providerEventId: string,
    payload: Prisma.InputJsonObject,
    reason: string,
  ) {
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
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')
        return { accepted: true, duplicate: true };
      throw error;
    }
  }

  private eventId(event: string, data: Record<string, unknown>, rawBody: Buffer) {
    const id = this.providerId(data.id);
    const reference =
      this.stringFrom(data.reference) ??
      this.stringFrom(data.customer_code) ??
      this.stringFrom((data.customer as Record<string, unknown> | undefined)?.customer_code);
    return `${event}:${id ?? reference ?? createHash('sha256').update(rawBody).digest('hex')}`.slice(
      0,
      255,
    );
  }

  private stringFrom(value: unknown): string | null {
    return typeof value === 'string' && value.trim() ? value.trim() : null;
  }
  private providerId(value: unknown) {
    return typeof value === 'string' || (typeof value === 'number' && Number.isSafeInteger(value))
      ? String(value)
      : null;
  }
}
