import { createHmac } from 'node:crypto';
import { ExecutionContext, NotFoundException } from '@nestjs/common';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Prisma } from '../generated/prisma/client.js';
import {
  LedgerDirection,
  PaymentStatus,
  SplitAllocationStatus,
  TransferStatus,
} from '../generated/prisma/enums.js';
import { AuthGuard } from '../src/auth/auth.guard.js';
import { BeneficiariesService } from '../src/beneficiaries/beneficiaries.service.js';
import { encryptPayoutAccount } from '../src/beneficiaries/payout-crypto.js';
import { LedgerService } from '../src/ledger/ledger.service.js';
import { CollectionAccountsService } from '../src/payments/collection-accounts.service.js';
import { DemoPaymentsService } from '../src/payments/demo-payments.service.js';
import { MockPaymentProvider } from '../src/payments/mock-payment.provider.js';
import { PaystackWebhookService } from '../src/payments/paystack-webhook.service.js';
import { SplitExecutionService } from '../src/payments/split-execution.service.js';
import { TransactionsService } from '../src/transactions/transactions.service.js';
import { SplitRulesService } from '../src/split-rules/split-rules.service.js';
import { WalletsService } from '../src/wallets/wallets.service.js';
import type { PrismaService } from '../src/prisma/prisma.service.js';
import type { PaystackClient } from '../src/payments/paystack.client.js';

function duplicateError() {
  const error = Object.create(
    Prisma.PrismaClientKnownRequestError.prototype,
  ) as Prisma.PrismaClientKnownRequestError;
  Object.assign(error, { code: 'P2002' });
  return error;
}

function memoryPrisma(userId: string, provider = 'PAYSTACK', kycStatus = 'APPROVED') {
  const state = {
    wallet: null as any,
    beneficiary: null as any,
    rules: [] as any[],
    payments: [] as any[],
    receipts: [] as any[],
    executions: [] as any[],
    allocations: [] as any[],
    transfers: [] as any[],
    ledgerTransactions: [] as any[],
    ledgerEntries: [] as any[],
    webhookEvents: [] as any[],
    providerCallsInTransaction: [] as boolean[],
    accounts: new Map<string, { id: string; currency: string }>(),
  };
  const now = new Date('2026-12-08T12:00:00Z');
  state.accounts.set('collection-ledger', {
    id: 'collection-ledger',
    currency: 'NGN',
  });
  const collection = {
    id: 'collection-1',
    userId,
    provider,
    providerCustomerCode: provider === 'PAYSTACK' ? 'CUS_test' : null,
    status: 'ACTIVE',
    isActive: true,
    currency: 'NGN',
    accountNumberCiphertext: provider === 'PAYSTACK' ? encryptPayoutAccount('0123456789') : null,
    accountNumberLast4: provider === 'PAYSTACK' ? '6789' : null,
    ledgerAccountId: 'collection-ledger',
    ledgerAccount: { id: 'collection-ledger', currency: 'NGN' },
  };
  const currentPayment = (id: string) => state.payments.find((item) => item.id === id);
  const currentExecution = (id: string) => state.executions.find((item) => item.id === id);
  const currentAllocation = (id: string) => state.allocations.find((item) => item.id === id);
  const currentTransfer = (id: string) => state.transfers.find((item) => item.id === id);
  const hydrateAllocation = (item: any) => ({
    ...item,
    execution: {
      ...currentExecution(item.splitExecutionId),
      salaryReceipt: state.receipts[0]
        ? {
            ...state.receipts[0],
            payment: currentPayment(state.receipts[0].paymentId),
            collectionAccount: collection,
          }
        : null,
    },
    rule: state.rules.find((rule) => rule.id === item.ruleId) ?? null,
    ledgerTransaction:
      state.ledgerTransactions.find((row) => row.id === item.ledgerTransactionId) ?? null,
    transfer: state.transfers.find((row) => row.splitAllocationId === item.id) ?? null,
  });
  const hydrateTransfer = (item: any) => ({
    ...item,
    payment: currentPayment(item.paymentId),
    beneficiary: state.beneficiary,
    splitExecution: item.splitExecutionId
      ? {
          ...currentExecution(item.splitExecutionId),
          salaryReceipt: hydrateReceipt(state.receipts[0]),
        }
      : null,
    splitAllocation: item.splitAllocationId ? currentAllocation(item.splitAllocationId) : null,
    ledgerTransaction:
      state.ledgerTransactions.find((row) => row.id === item.ledgerTransactionId) ?? null,
    settlementLedgerTransaction:
      state.ledgerTransactions.find((row) => row.id === item.settlementLedgerTransactionId) ?? null,
  });
  const hydrateReceipt = (item: any) =>
    item
      ? {
          ...item,
          payment: currentPayment(item.paymentId),
          collectionAccount: collection,
          splitExecution: item.splitExecutionId
            ? {
                ...currentExecution(item.splitExecutionId),
                allocations: state.allocations
                  .filter((row) => row.splitExecutionId === item.splitExecutionId)
                  .map(hydrateAllocation),
              }
            : null,
        }
      : null;

  const tx: any = {
    $queryRaw: vi.fn(async () => [{ id: 'locked' }]),
    collectionAccount: {
      findFirst: vi.fn(async ({ where }: any) =>
        where.id === collection.id || where.userId === userId ? collection : null,
      ),
      findMany: vi.fn(async () => [collection]),
      update: vi.fn(async ({ data }: any) => Object.assign(collection, data)),
    },
    ledgerAccount: {
      upsert: vi.fn(async ({ where, create }: any) => {
        const account = state.accounts.get(where.id) ?? {
          id: where.id,
          currency: create.currency,
        };
        state.accounts.set(account.id, account);
        return account;
      }),
      findMany: vi.fn(async ({ where }: any) =>
        where.id.in.map((id: string) => state.accounts.get(id)).filter(Boolean),
      ),
    },
    ledgerTransaction: {
      findUnique: vi.fn(
        async ({ where }: any) =>
          state.ledgerTransactions.find((row) => row.idempotencyKey === where.idempotencyKey) ??
          null,
      ),
      create: vi.fn(async ({ data }: any) => {
        const entries = data.entries.create.map((entry: any) => ({
          ...entry,
          id: `entry-${state.ledgerEntries.length + 1}`,
          currency: data.currency,
        }));
        const row = {
          id: `ledger-${state.ledgerTransactions.length + 1}`,
          ...data,
          splitExecutionId: data.splitExecutionId ?? null,
          entries,
          createdAt: now,
        };
        state.ledgerTransactions.push(row);
        state.ledgerEntries.push(...entries);
        return row;
      }),
    },
    payment: {
      findUnique: vi.fn(async ({ where }: any) => {
        const row = state.payments.find((item) => item.idempotencyKey === where.idempotencyKey);
        if (!row) return null;
        const receipt = state.receipts.find((item) => item.paymentId === row.id);
        return {
          ...row,
          salaryReceipt: receipt
            ? {
                ...receipt,
                splitExecution: receipt.splitExecutionId
                  ? currentExecution(receipt.splitExecutionId)
                  : null,
              }
            : null,
        };
      }),
      create: vi.fn(async ({ data }: any) => {
        const row = {
          id: `payment-${state.payments.length + 1}`,
          ...data,
          createdAt: now,
        };
        state.payments.push(row);
        return row;
      }),
      update: vi.fn(async ({ where, data }: any) => Object.assign(currentPayment(where.id), data)),
    },
    salaryReceipt: {
      findFirst: vi.fn(async ({ where }: any) => {
        if (where.collectionAccountId)
          return (
            state.receipts.find(
              (row) =>
                row.collectionAccountId === where.collectionAccountId &&
                row.providerEventId === where.providerEventId,
            ) ?? null
          );
        return state.receipts.find((row) => row.id === where.id && row.userId === where.userId)
          ? hydrateReceipt(
              state.receipts.find((row) => row.id === where.id && row.userId === where.userId),
            )
          : null;
      }),
      create: vi.fn(async ({ data }: any) => {
        const row = {
          id: `receipt-${state.receipts.length + 1}`,
          ...data,
          splitExecutionId: null,
          createdAt: now,
        };
        state.receipts.push(row);
        return row;
      }),
      findMany: vi.fn(async ({ where, take }: any) =>
        state.receipts
          .filter((row) => row.userId === where.userId)
          .slice(0, take)
          .map(hydrateReceipt),
      ),
    },
    splitExecution: {
      create: vi.fn(async ({ data }: any) => {
        const row = {
          id: `execution-${state.executions.length + 1}`,
          ...data,
          startedAt: now,
        };
        state.executions.push(row);
        const receipt = state.receipts.find((item) => item.id === data.salaryReceiptId);
        if (receipt) receipt.splitExecutionId = row.id;
        return row;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const row = currentExecution(where.id);
        for (const [key, value] of Object.entries(data)) {
          if (value && typeof value === 'object' && 'increment' in value)
            row[key] += (value as any).increment;
          else if (value && typeof value === 'object' && 'decrement' in value)
            row[key] -= (value as any).decrement;
          else row[key] = value;
        }
        return row;
      }),
      findUnique: vi.fn(async ({ where }: any) => currentExecution(where.id)),
      findUniqueOrThrow: vi.fn(async ({ where }: any) => currentExecution(where.id)),
      findFirst: vi.fn(async ({ where }: any) =>
        currentExecution(where.id) && currentExecution(where.id).userId === where.userId
          ? currentExecution(where.id)
          : null,
      ),
    },
    kYCVerification: {
      findFirst: vi.fn(async ({ where }: any) =>
        where.userId === userId ? { id: 'kyc-status', status: kycStatus, createdAt: now } : null,
      ),
    },
    splitRule: {
      findMany: vi.fn(async ({ where }: any) =>
        state.rules
          .filter((rule) => rule.userId === where.userId && (!where.isActive || rule.isActive))
          .map((rule) => ({
            ...rule,
            wallet: rule.walletId ? state.wallet : null,
            beneficiary: rule.beneficiaryId ? state.beneficiary : null,
          })),
      ),
    },
    splitAllocation: {
      create: vi.fn(async ({ data }: any) => {
        const row = {
          id: `allocation-${state.allocations.length + 1}`,
          ...data,
          createdAt: now,
          updatedAt: now,
        };
        state.allocations.push(row);
        return row;
      }),
      update: vi.fn(async ({ where, data }: any) =>
        Object.assign(currentAllocation(where.id), data),
      ),
      findMany: vi.fn(async ({ where }: any) =>
        state.allocations
          .filter((row) => row.splitExecutionId === where.splitExecutionId)
          .map((row) => ({ status: row.status })),
      ),
    },
    transfer: {
      create: vi.fn(async ({ data }: any) => {
        const row = {
          id: `transfer-${state.transfers.length + 1}`,
          ...data,
          createdAt: now,
          updatedAt: now,
        };
        state.transfers.push(row);
        return row;
      }),
      update: vi.fn(async ({ where, data }: any) =>
        Object.assign(currentTransfer(where.id), data, { updatedAt: now }),
      ),
      updateMany: vi.fn(async ({ where, data }: any) => {
        const row = currentTransfer(where.id);
        const matches =
          typeof where.status === 'string'
            ? row?.status === where.status
            : !where.status?.in || where.status.in.includes(row?.status);
        if (!row || !matches) return { count: 0 };
        Object.assign(row, data);
        return { count: 1 };
      }),
      findUnique: vi.fn(async ({ where }: any) => {
        const row = where.id
          ? currentTransfer(where.id)
          : state.transfers.find((item) => item.providerReference === where.providerReference);
        return row ? hydrateTransfer(row) : null;
      }),
      findUniqueOrThrow: vi.fn(async ({ where }: any) =>
        hydrateTransfer(currentTransfer(where.id)),
      ),
    },
    webhookEvent: {
      create: vi.fn(async ({ data }: any) => {
        if (
          state.webhookEvents.some(
            (row) => row.provider === data.provider && row.providerEventId === data.providerEventId,
          )
        )
          throw duplicateError();
        const row = {
          id: `webhook-${state.webhookEvents.length + 1}`,
          ...data,
        };
        state.webhookEvents.push(row);
        return row;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const row = state.webhookEvents.find(
          (item) =>
            item.provider === where.provider_providerEventId.provider &&
            item.providerEventId === where.provider_providerEventId.providerEventId,
        );
        return Object.assign(row, data);
      }),
    },
  };
  const prisma: any = {
    ...tx,
    $transaction: vi.fn(async (operation: any) =>
      typeof operation === 'function' ? operation(tx) : Promise.all(operation),
    ),
    wallet: {
      create: vi.fn(async ({ data }: any) => {
        state.wallet = {
          id: 'wallet-1',
          userId,
          name: data.name,
          category: data.category,
          description: data.description ?? null,
          targetMinor: data.targetMinor ?? null,
          currency: data.currency,
          isArchived: false,
          createdAt: now,
          ledgerAccountId: 'wallet-ledger',
          ledgerAccount: { id: 'wallet-ledger', currency: data.currency },
        };
        state.accounts.set('wallet-ledger', {
          id: 'wallet-ledger',
          currency: data.currency,
        });
        return state.wallet;
      }),
      findFirst: vi.fn(async ({ where }: any) =>
        state.wallet && state.wallet.id === where.id && state.wallet.userId === where.userId
          ? state.wallet
          : null,
      ),
      findMany: vi.fn(async ({ where }: any) =>
        state.wallet?.userId === where.userId ? [state.wallet] : [],
      ),
    },
    beneficiary: {
      create: vi.fn(async ({ data }: any) => {
        state.beneficiary = {
          id: 'beneficiary-1',
          userId,
          name: data.name,
          category: data.category,
          bankCode: data.bankCode,
          bankName: data.bankName,
          accountName: data.accountName,
          accountNumberCiphertext: data.accountNumberCiphertext,
          accountNumberLast4: data.accountNumberLast4,
          narration: data.narration,
          currency: data.currency,
          isArchived: false,
          providerRecipientCode: null,
          ledgerAccountId: 'beneficiary-ledger',
          ledgerAccount: { id: 'beneficiary-ledger', currency: data.currency },
          createdAt: now,
        };
        state.accounts.set('beneficiary-ledger', {
          id: 'beneficiary-ledger',
          currency: data.currency,
        });
        return state.beneficiary;
      }),
      findFirst: vi.fn(async ({ where }: any) =>
        state.beneficiary &&
        state.beneficiary.id === where.id &&
        state.beneficiary.userId === where.userId
          ? state.beneficiary
          : null,
      ),
      findMany: vi.fn(async ({ where }: any) =>
        state.beneficiary?.userId === where.userId ? [state.beneficiary] : [],
      ),
      updateMany: vi.fn(async ({ where, data }: any) => {
        if (
          !state.beneficiary ||
          state.beneficiary.id !== where.id ||
          state.beneficiary.userId !== where.userId
        )
          return { count: 0 };
        Object.assign(state.beneficiary, data);
        return { count: 1 };
      }),
      findUniqueOrThrow: vi.fn(async () => state.beneficiary),
    },
    splitRule: {
      findFirst: vi.fn(
        async ({ where }: any) =>
          state.rules.find((rule) => rule.id === where.id && rule.userId === where.userId) ?? null,
      ),
      create: vi.fn(async ({ data }: any) => {
        const row = {
          id: `rule-${state.rules.length + 1}`,
          ...data,
          isActive: true,
          createdAt: now,
          updatedAt: now,
          wallet: data.walletId ? state.wallet : null,
          beneficiary: data.beneficiaryId ? state.beneficiary : null,
        };
        state.rules.push(row);
        return row;
      }),
      findMany: vi.fn(async ({ where }: any) =>
        state.rules.filter((rule) => rule.userId === where.userId),
      ),
    },
    collectionAccount: {
      findMany: vi.fn(async () => [collection]),
      findFirst: tx.collectionAccount.findFirst,
    },
    transfer: {
      ...tx.transfer,
      findMany: vi.fn(async ({ where, take }: any) =>
        state.transfers
          .filter(
            (row) =>
              (!where.splitExecutionId || row.splitExecutionId === where.splitExecutionId) &&
              (!(where.splitExecution?.is?.userId ?? where.splitExecution?.userId) ||
                currentExecution(row.splitExecutionId)?.userId ===
                  (where.splitExecution?.is?.userId ?? where.splitExecution?.userId)) &&
              (!where.status || row.status === where.status),
          )
          .slice(0, take)
          .map(hydrateTransfer),
      ),
      count: vi.fn(
        async ({ where }: any) =>
          state.transfers.filter(
            (row) =>
              currentExecution(row.splitExecutionId)?.userId ===
              (where.splitExecution?.is?.userId ?? where.splitExecution?.userId),
          ).length,
      ),
      findFirst: vi.fn(async ({ where }: any) => {
        const row = state.transfers.find(
          (item) =>
            item.id === where.id &&
            item.splitExecutionId &&
            currentExecution(item.splitExecutionId)?.userId === where.splitExecution.userId,
        );
        return row ? hydrateTransfer(row) : null;
      }),
    },
    salaryReceipt: {
      ...tx.salaryReceipt,
      findFirst: vi.fn(async ({ where }: any) => {
        const row = state.receipts.find(
          (item) => item.id === where.id && item.userId === where.userId,
        );
        return row ? hydrateReceipt(row) : null;
      }),
      count: vi.fn(
        async ({ where }: any) =>
          state.receipts.filter((row) => row.userId === where.userId).length,
      ),
    },
    splitAllocation: {
      ...tx.splitAllocation,
      findMany: vi.fn(async ({ where, take }: any) =>
        state.allocations
          .filter(
            (row) =>
              row.destinationType === where.destinationType &&
              currentExecution(row.splitExecutionId)?.userId ===
                (where.execution?.is?.userId ?? where.execution?.userId),
          )
          .slice(0, take)
          .map(hydrateAllocation),
      ),
      count: vi.fn(
        async ({ where }: any) =>
          state.allocations.filter(
            (row) =>
              currentExecution(row.splitExecutionId)?.userId ===
              (where.execution?.is?.userId ?? where.execution?.userId),
          ).length,
      ),
      findFirst: vi.fn(async ({ where }: any) => {
        const row = currentAllocation(where.id);
        return row && currentExecution(row.splitExecutionId)?.userId === where.execution.userId
          ? hydrateAllocation(row)
          : null;
      }),
    },
    splitExecution: {
      ...tx.splitExecution,
      findFirst: vi.fn(async ({ where }: any) =>
        currentExecution(where.id)?.userId === where.userId
          ? {
              ...currentExecution(where.id),
              salaryReceipt: hydrateReceipt(state.receipts[0]),
              allocations: state.allocations
                .filter((item) => item.splitExecutionId === where.id)
                .map(hydrateAllocation),
            }
          : null,
      ),
    },
    kYCVerification: tx.kYCVerification,
  };
  return { prisma: prisma as PrismaService, state, tx, collection };
}

describe('financial workflow integration (fixtures; no provider network calls)', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('authenticates, configures destinations, ingests a signed salary, allocates, reconciles, and serves owned history', async () => {
    vi.stubEnv('PAYSTACK_MODE', 'test');
    vi.stubEnv('PAYSTACK_SECRET_KEY', 'sk_test_unit_flow');
    vi.stubEnv('PAYSTACK_WEBHOOK_SECRET', 'whsec_unit_flow');
    vi.stubEnv('PAYOUT_ENCRYPTION_KEY', Buffer.alloc(32, 7).toString('base64'));
    const userId = 'user-flow-1';
    const fixture = memoryPrisma(userId);
    const verifyAccessToken = vi.fn().mockResolvedValue({
      id: 'supabase-1',
      email: 'flow@example.test',
      user_metadata: {},
    });
    const request: any = { headers: { authorization: 'Bearer fixture-token' } };
    const context = {
      switchToHttp: () => ({ getRequest: () => request }),
    } as ExecutionContext;
    const guard = new AuthGuard(
      { verifyAccessToken } as any,
      {
        provisionFromVerifiedIdentity: async () => ({
          id: userId,
          authUserId: 'supabase-1',
          email: 'flow@example.test',
          role: 'CUSTOMER',
        }),
      } as any,
    );
    expect(await guard.canActivate(context)).toBe(true);
    expect(request.user.id).toBe(userId);

    const wallets = new WalletsService(fixture.prisma);
    const beneficiaries = new BeneficiariesService(fixture.prisma);
    const rules = new SplitRulesService(fixture.prisma);
    const wallet = await wallets.create(userId, {
      name: 'Rainy day',
      category: 'Savings',
      currency: 'NGN',
    });
    const beneficiary = await beneficiaries.create(userId, {
      name: 'Rent',
      category: 'Housing',
      bankCode: '058',
      bankName: 'Test Bank',
      accountName: 'Rent Owner',
      accountNumber: '1234567890',
      currency: 'NGN',
    });
    const secondBeneficiary = await beneficiaries.create(userId, {
      name: 'Utilities',
      category: 'Bills',
      bankCode: '058',
      bankName: 'Test Bank',
      accountName: 'Utilities Owner',
      accountNumber: '1234567891',
      currency: 'NGN',
    });
    await rules.create(userId, {
      name: 'Savings',
      destinationType: 'WALLET',
      destinationId: wallet.id,
      method: 'FIXED',
      fixedMinor: '300000',
      priority: 1,
    });
    await rules.create(userId, {
      name: 'Rent',
      destinationType: 'BENEFICIARY',
      destinationId: beneficiary.id,
      method: 'FIXED',
      fixedMinor: '200000',
      priority: 2,
    });
    await rules.create(userId, {
      name: 'Utilities',
      destinationType: 'BENEFICIARY',
      destinationId: secondBeneficiary.id,
      method: 'FIXED',
      fixedMinor: '100000',
      priority: 3,
    });

    const provider = {
      name: 'PAYSTACK',
      verifyTransaction: vi.fn().mockResolvedValue({
        id: 9001,
        reference: 'salary-ref-9001',
        status: 'success',
        amount: 1000000,
        currency: 'NGN',
        domain: 'test',
        channel: 'dedicated_nuban',
        paid_at: '2026-12-08T12:00:00.000Z',
        authorization: { receiver_bank_account_number: '0123456789' },
        customer: { customer_code: 'CUS_test' },
      }),
      createTransferRecipient: vi
        .fn()
        .mockImplementation(async () => ({ recipient_code: 'RCP_test' })),
      initiateTransfer: vi.fn().mockImplementation(async (input: any) => {
        fixture.state.providerCallsInTransaction.push(false);
        return {
          id: input.amountMinor === 200000n ? 77 : 78,
          transfer_code: 'TRF_test',
          reference: input.reference,
          amount: Number(input.amountMinor),
          currency: 'NGN',
          domain: 'test',
          status: 'pending',
        };
      }),
      verifyTransfer: vi.fn(),
    };
    const ledger = new LedgerService(fixture.prisma);
    const execution = new SplitExecutionService(
      fixture.prisma,
      ledger,
      provider as unknown as PaystackClient,
    );
    const notifications = { record: vi.fn().mockResolvedValue(undefined) };
    const collectionAccounts = new CollectionAccountsService(
      fixture.prisma,
      provider as unknown as PaystackClient,
      provider as never,
    );
    const webhook = new PaystackWebhookService(
      fixture.prisma,
      provider as unknown as PaystackClient,
      collectionAccounts,
      execution,
      notifications as any,
    );

    const salaryBody = Buffer.from(
      JSON.stringify({
        event: 'charge.success',
        data: {
          id: 9001,
          reference: 'salary-ref-9001',
          amount: 1000000,
          currency: 'NGN',
        },
      }),
    );
    const salarySignature = createHmac('sha512', 'sk_test_unit_flow')
      .update(salaryBody)
      .digest('hex');
    const invalidSignatureCalls = provider.verifyTransaction.mock.calls.length;
    await expect(webhook.handle(salaryBody, { legacy: 'bad-signature' })).rejects.toThrow(
      'Invalid Paystack webhook signature',
    );
    expect(provider.verifyTransaction).toHaveBeenCalledTimes(invalidSignatureCalls);
    const salaryResult = await webhook.handle(salaryBody, {
      legacy: salarySignature,
    });
    expect(salaryResult).toMatchObject({
      accepted: true,
      duplicate: false,
      kind: 'salary',
    });
    expect(fixture.state.receipts).toHaveLength(1);
    expect(fixture.state.allocations).toHaveLength(3);
    expect(fixture.state.transfers).toHaveLength(2);
    expect(
      fixture.state.transfers.every(
        (transfer: any) => transfer.status === TransferStatus.PROCESSING,
      ),
    ).toBe(true);
    expect(provider.initiateTransfer).toHaveBeenCalledTimes(2);
    expect(fixture.state.providerCallsInTransaction).toEqual([false, false]);

    provider.verifyTransfer.mockResolvedValue({
      id: 77,
      transfer_code: 'TRF_test',
      reference: fixture.state.transfers[0].providerReference,
      amount: 200000,
      currency: 'NGN',
      domain: 'test',
      status: 'pending',
    });
    const pendingResult = await execution.reconcileTransfer(userId, fixture.state.transfers[0].id);
    expect(pendingResult?.status).toBe(TransferStatus.REQUIRES_RECONCILIATION);
    expect(fixture.state.ledgerTransactions).toHaveLength(4);
    expect(provider.initiateTransfer).toHaveBeenCalledTimes(2);

    const failedTransfer = fixture.state.transfers[1];
    const failedBody = Buffer.from(
      JSON.stringify({
        event: 'transfer.failed',
        data: {
          id: 78,
          reference: failedTransfer.providerReference,
          status: 'failed',
          amount: 100000,
          currency: 'NGN',
          domain: 'test',
        },
      }),
    );
    const failedSignature = createHmac('sha512', 'sk_test_unit_flow')
      .update(failedBody)
      .digest('hex');
    await webhook.handle(failedBody, { legacy: failedSignature });
    expect(failedTransfer.status).toBe(TransferStatus.FAILED);
    expect(
      fixture.state.payments.find((payment) => payment.id === failedTransfer.paymentId).status,
    ).toBe(PaymentStatus.FAILED);

    const recordedTransactions = fixture.state.ledgerTransactions.length;
    const duplicate = await webhook.handle(salaryBody, {
      legacy: salarySignature,
    });
    expect(duplicate).toMatchObject({ accepted: true, duplicate: true });
    expect(fixture.state.receipts).toHaveLength(1);
    expect(fixture.state.ledgerTransactions).toHaveLength(recordedTransactions);
    expect(provider.initiateTransfer).toHaveBeenCalledTimes(2);
    for (const posting of fixture.state.ledgerTransactions) {
      const debit = posting.entries
        .filter((entry: any) => entry.direction === LedgerDirection.DEBIT)
        .reduce((sum: bigint, entry: any) => sum + entry.amountMinor, 0n);
      const credit = posting.entries
        .filter((entry: any) => entry.direction === LedgerDirection.CREDIT)
        .reduce((sum: bigint, entry: any) => sum + entry.amountMinor, 0n);
      expect(debit).toBe(credit);
    }

    const transfer = fixture.state.transfers[0];
    const transferBody = Buffer.from(
      JSON.stringify({
        event: 'transfer.success',
        data: {
          id: 77,
          reference: transfer.providerReference,
          status: 'success',
          amount: 200000,
          currency: 'NGN',
          domain: 'test',
        },
      }),
    );
    const transferSignature = createHmac('sha512', 'sk_test_unit_flow')
      .update(transferBody)
      .digest('hex');
    await webhook.handle(transferBody, { legacy: transferSignature });
    expect(transfer.status).toBe(TransferStatus.SUCCEEDED);
    expect(fixture.state.payments.find((payment) => payment.id === transfer.paymentId).status).toBe(
      PaymentStatus.CONFIRMED,
    );
    expect(
      fixture.state.allocations.find((item) => item.id === transfer.splitAllocationId).status,
    ).toBe(SplitAllocationStatus.COMPLETED);
    expect(fixture.state.ledgerTransactions).toHaveLength(6);

    const history = new TransactionsService(fixture.prisma);
    const page = await history.list(userId, { page: 1, limit: 25 });
    expect(page.items.map((item: any) => item.type)).toEqual(
      expect.arrayContaining(['SALARY_RECEIPT', 'WALLET_ALLOCATION', 'BENEFICIARY_TRANSFER']),
    );
    const receiptDetails = await history.get(userId, fixture.state.receipts[0].id);
    expect(receiptDetails.details.allocations).toHaveLength(3);
    const transferDetails = await history.get(userId, transfer.id);
    expect(transferDetails.status).toBe(TransferStatus.SUCCEEDED);
    await expect(history.get('another-user', fixture.state.receipts[0].id)).rejects.toBeInstanceOf(
      NotFoundException,
    );

    await expect(execution.runNow(userId, fixture.state.receipts[0].id)).rejects.toThrow(
      'already been processed',
    );
    expect(fixture.state.allocations).toHaveLength(3);
    expect(provider.initiateTransfer).toHaveBeenCalledTimes(2);
  });

  it('runs a demo salary through shared ledger allocation and mock transfer reconciliation', async () => {
    vi.stubEnv('PAYOUT_ENCRYPTION_KEY', Buffer.alloc(32, 9).toString('base64'));
    const userId = 'user-mock-flow';
    const fixture = memoryPrisma(userId, 'MOCK');
    const provider = new MockPaymentProvider();
    const ledger = new LedgerService(fixture.prisma);
    const execution = new SplitExecutionService(fixture.prisma, ledger, provider);
    const wallets = new WalletsService(fixture.prisma);
    const beneficiaries = new BeneficiariesService(fixture.prisma);
    const rules = new SplitRulesService(fixture.prisma);
    const wallet = await wallets.create(userId, {
      name: 'Demo savings',
      category: 'Savings',
      currency: 'NGN',
    });
    const successfulBeneficiary = await beneficiaries.create(userId, {
      name: 'Demo rent',
      category: 'Housing',
      bankCode: '058',
      bankName: 'Demo bank',
      accountName: 'Demo recipient one',
      accountNumber: '1234567890',
      currency: 'NGN',
    });
    const failedBeneficiary = await beneficiaries.create(userId, {
      name: 'Demo utilities',
      category: 'Bills',
      bankCode: '058',
      bankName: 'Demo bank',
      accountName: 'Demo recipient two',
      accountNumber: '1234567891',
      currency: 'NGN',
    });
    await rules.create(userId, {
      name: 'Demo savings',
      destinationType: 'WALLET',
      destinationId: wallet.id,
      method: 'FIXED',
      fixedMinor: '300000',
      priority: 1,
    });
    await rules.create(userId, {
      name: 'Demo rent',
      destinationType: 'BENEFICIARY',
      destinationId: successfulBeneficiary.id,
      method: 'FIXED',
      fixedMinor: '200000',
      priority: 2,
    });
    await rules.create(userId, {
      name: 'Demo utilities',
      destinationType: 'BENEFICIARY',
      destinationId: failedBeneficiary.id,
      method: 'FIXED',
      fixedMinor: '100000',
      priority: 3,
    });

    const demo = new DemoPaymentsService(fixture.prisma, execution, provider);
    expect(demo.status().enabled).toBe(true);
    const salary = await demo.createSalaryPayment(userId, 1_000_000n, 'mock-flow-key-1');
    expect(fixture.state.receipts).toHaveLength(1);
    expect(fixture.state.payments[0]).toMatchObject({ provider: 'MOCK', status: 'CONFIRMED' });
    expect(fixture.state.payments[0].metadata).toMatchObject({ simulated: true, demo: true });
    expect(fixture.state.allocations).toHaveLength(3);
    expect(fixture.state.transfers).toHaveLength(2);
    expect(fixture.state.transfers.every((transfer: any) => transfer.status === 'PROCESSING')).toBe(
      true,
    );
    expect(fixture.state.ledgerTransactions).toHaveLength(4);

    await demo.simulateTransferOutcome(userId, fixture.state.transfers[0].id, 'success');
    await demo.simulateTransferOutcome(userId, fixture.state.transfers[1].id, 'failed');
    expect(
      fixture.state.transfers
        .map((transfer: any) => transfer.status)
        .sort((first: string, second: string) => first.localeCompare(second)),
    ).toEqual(['FAILED', 'SUCCEEDED']);
    const walletCredits = fixture.state.ledgerEntries
      .filter((entry: any) => entry.ledgerAccountId === 'wallet-ledger')
      .reduce((sum: bigint, entry: any) => sum + entry.amountMinor, 0n);
    expect(walletCredits).toBe(300_000n);

    const history = await new TransactionsService(fixture.prisma).list(userId, {
      page: 1,
      limit: 20,
    });
    expect(
      history.items.some((item: any) => item.type === 'SALARY_RECEIPT' && item.details.simulated),
    ).toBe(true);
    expect(
      history.items
        .filter((item: any) => item.type === 'BENEFICIARY_TRANSFER')
        .every((item: any) => item.details.simulated),
    ).toBe(true);
    for (const posting of fixture.state.ledgerTransactions) {
      const debit = posting.entries
        .filter((entry: any) => entry.direction === LedgerDirection.DEBIT)
        .reduce((sum: bigint, entry: any) => sum + entry.amountMinor, 0n);
      const credit = posting.entries
        .filter((entry: any) => entry.direction === LedgerDirection.CREDIT)
        .reduce((sum: bigint, entry: any) => sum + entry.amountMinor, 0n);
      expect(debit).toBe(credit);
    }
    expect(salary.id).toBeTruthy();
    await expect(
      demo.simulateTransferOutcome('another-user', fixture.state.transfers[0].id, 'success'),
    ).rejects.toThrow(NotFoundException);
    await expect(
      execution.reconcileTransfer(userId, fixture.state.transfers[0].id),
    ).rejects.toThrow('Use the demo outcome action');
  });

  it('records a simulated receipt but blocks allocation when server-side KYC is not approved', async () => {
    vi.stubEnv('PAYOUT_ENCRYPTION_KEY', Buffer.alloc(32, 9).toString('base64'));
    const userId = 'user-mock-kyc-block';
    const fixture = memoryPrisma(userId, 'MOCK', 'PENDING');
    const provider = new MockPaymentProvider();
    const execution = new SplitExecutionService(
      fixture.prisma,
      new LedgerService(fixture.prisma),
      provider,
    );
    const demo = new DemoPaymentsService(fixture.prisma, execution, provider);

    const result = await demo.createSalaryPayment(userId, 100_000n, 'mock-kyc-key-1');

    expect(result).toMatchObject({ status: 'BLOCKED', allocatedMinor: '0' });
    expect(fixture.state.receipts).toHaveLength(1);
    expect(fixture.state.allocations).toHaveLength(0);
    expect(fixture.state.transfers).toHaveLength(0);
    expect(fixture.state.ledgerTransactions).toHaveLength(1);
  });
});
