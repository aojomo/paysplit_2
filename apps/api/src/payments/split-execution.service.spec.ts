import { describe, expect, it, vi } from 'vitest';
import type { Prisma } from '../../generated/prisma/client.js';
import { LedgerService } from '../ledger/ledger.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { SplitExecutionService } from './split-execution.service.js';
import { PaystackClient } from './paystack.client.js';

describe('SplitExecutionService salary idempotency', () => {
  it('returns the existing execution for a repeated salary receipt event without new writes', async () => {
    const findFirst = vi.fn().mockResolvedValue({ splitExecution: { id: 'execution-existing' } });
    const receiptCreate = vi.fn();
    const paymentCreate = vi.fn();
    const executionCreate = vi.fn();
    const tx = {
      salaryReceipt: { findFirst, create: receiptCreate },
      payment: { create: paymentCreate },
      splitExecution: { create: executionCreate },
    } as unknown as Prisma.TransactionClient;
    const service = new SplitExecutionService(
      {} as PrismaService,
      {} as LedgerService,
      {} as PaystackClient,
    );
    const result = await service.recordVerifiedSalary(tx, {
      userId: 'user-1',
      collectionAccountId: 'collection-1',
      providerPaymentId: 'paystack-1',
      reference: 'salary-ref',
      providerEventId: 'charge.success:1',
      amountMinor: BigInt(250000),
      currency: 'NGN',
      confirmedAt: new Date('2026-12-08T00:00:00Z'),
    });
    expect(result).toBe('execution-existing');
    expect(findFirst).toHaveBeenCalledOnce();
    expect(receiptCreate).not.toHaveBeenCalled();
    expect(paymentCreate).not.toHaveBeenCalled();
    expect(executionCreate).not.toHaveBeenCalled();
  });
});
