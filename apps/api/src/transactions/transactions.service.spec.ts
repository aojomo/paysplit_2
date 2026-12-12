import { describe, expect, it, vi } from 'vitest';
import type { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { TransactionsService } from './transactions.service.js';

describe('TransactionsService history filters', () => {
  it('applies the supported filters before pagination and reports the filtered total', async () => {
    const confirmedAt = new Date('2026-12-09T10:00:00.000Z');
    const receipt = (id: string) => ({
      id,
      amountMinor: BigInt(15000000),
      currency: 'NGN',
      confirmedAt,
      paymentId: `payment-${id}`,
      payment: {
        id: `payment-${id}`,
        status: 'CONFIRMED',
        metadata: { reference: 'salary-reference' },
        providerPaymentId: null,
      },
      splitExecution: null,
    });
    const receiptFindMany = vi.fn().mockResolvedValue([receipt('receipt-1'), receipt('receipt-2')]);
    const allocationFindMany = vi.fn().mockResolvedValue([]);
    const transferFindMany = vi.fn().mockResolvedValue([]);
    const salaryReceiptCount = vi.fn().mockResolvedValue(5);
    const splitAllocationCount = vi.fn().mockResolvedValue(0);
    const transferCount = vi.fn().mockResolvedValue(0);
    const prisma = {
      salaryReceipt: { findMany: receiptFindMany, count: salaryReceiptCount },
      splitAllocation: { findMany: allocationFindMany, count: splitAllocationCount },
      transfer: { findMany: transferFindMany, count: transferCount },
    } as unknown as PrismaService;
    const service = new TransactionsService(prisma);

    const result = await service.list('user-1', {
      page: 2,
      limit: 1,
      type: 'SALARY_RECEIPT',
      status: 'CONFIRMED',
      search: 'salary-reference',
    });

    expect(receiptFindMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          userId: 'user-1',
          payment: {
            is: expect.objectContaining({ kind: 'SALARY_PAY_IN', status: 'CONFIRMED' }),
          },
          OR: expect.arrayContaining([
            expect.objectContaining({
              payment: {
                is: expect.objectContaining({
                  OR: expect.arrayContaining([
                    expect.objectContaining({
                      metadata: { path: ['reference'], string_contains: 'salary-reference' },
                    }),
                  ]),
                }),
              },
            }),
          ]),
        }),
        take: 3,
      }),
    );
    expect(allocationFindMany).toHaveBeenCalledWith(expect.objectContaining({ take: 0 }));
    expect(transferFindMany).toHaveBeenCalledWith(expect.objectContaining({ take: 0 }));
    expect(result.items).toHaveLength(1);
    expect(result.total).toBe(5);
    expect(result.hasMore).toBe(true);
  });

  it('does not query invalid enum statuses against unrelated transaction types', async () => {
    const salaryReceiptFindMany = vi.fn().mockResolvedValue([]);
    const splitAllocationFindMany = vi.fn().mockResolvedValue([]);
    const transferFindMany = vi.fn().mockResolvedValue([]);
    const prisma = {
      salaryReceipt: { findMany: salaryReceiptFindMany, count: vi.fn().mockResolvedValue(0) },
      splitAllocation: { findMany: splitAllocationFindMany, count: vi.fn().mockResolvedValue(0) },
      transfer: { findMany: transferFindMany, count: vi.fn().mockResolvedValue(0) },
    } as unknown as PrismaService;

    await new TransactionsService(prisma).list('user-1', {
      page: 1,
      limit: 25,
      status: 'SUCCEEDED',
    });

    const receiptQuery = salaryReceiptFindMany.mock
      .calls[0]?.[0] as Prisma.SalaryReceiptFindManyArgs;
    const allocationQuery = splitAllocationFindMany.mock
      .calls[0]?.[0] as Prisma.SplitAllocationFindManyArgs;
    const transferQuery = transferFindMany.mock.calls[0]?.[0] as Prisma.TransferFindManyArgs;
    expect(receiptQuery.where?.id).toEqual({ equals: '__none__' });
    expect(allocationQuery.where?.id).toEqual({ equals: '__none__' });
    expect(transferQuery.where?.status).toBe('SUCCEEDED');
  });
});
