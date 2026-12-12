import { describe, expect, it } from 'vitest';
import { UnprocessableEntityException } from '@nestjs/common';
import { validateLedgerPosting } from '../src/ledger/ledger.service.js';
import { LedgerService } from '../src/ledger/ledger.service.js';
import { ConflictException } from '@nestjs/common';
import { vi } from 'vitest';
import { PrismaService } from '../src/prisma/prisma.service.js';

const balanced = {
  reference: 'receipt:test',
  idempotencyKey: 'salary:test',
  description: 'Salary receipt',
  currency: 'NGN',
  entries: [
    {
      ledgerAccountId: 'collection',
      direction: 'DEBIT' as const,
      amountMinor: BigInt(10000),
    },
    {
      ledgerAccountId: 'clearing',
      direction: 'CREDIT' as const,
      amountMinor: BigInt(10000),
    },
  ],
};

describe('validateLedgerPosting', () => {
  it('accepts a balanced transaction with positive integer amounts', () =>
    expect(() => validateLedgerPosting(balanced)).not.toThrow());
  it('rejects unbalanced entries', () =>
    expect(() =>
      validateLedgerPosting({
        ...balanced,
        entries: [
          ...balanced.entries.slice(0, 1),
          { ...balanced.entries[1], amountMinor: BigInt(9999) },
        ],
      }),
    ).toThrow(UnprocessableEntityException));
  it('rejects a one-sided transaction', () =>
    expect(() =>
      validateLedgerPosting({
        ...balanced,
        entries: balanced.entries.slice(0, 1),
      }),
    ).toThrow(UnprocessableEntityException));
});

describe('LedgerService idempotency', () => {
  const input = { ...balanced, splitExecutionId: 'execution-1' };
  const existing = {
    id: 'ledger-1',
    reference: input.reference,
    idempotencyKey: input.idempotencyKey,
    description: input.description,
    currency: input.currency,
    splitExecutionId: 'execution-1',
    entries: input.entries.map((entry) => ({ ...entry, currency: 'NGN' })),
  };

  it('returns an identical existing ledger transaction for a repeated key', async () => {
    const findUnique = vi.fn().mockResolvedValue(existing);
    const service = new LedgerService({} as PrismaService);
    const result = await service.postInTransaction(
      { ledgerTransaction: { findUnique } } as never,
      input,
    );
    expect(result).toBe(existing);
    expect(findUnique).toHaveBeenCalledOnce();
  });

  it('rejects reuse of an idempotency key with different entries', async () => {
    const service = new LedgerService({} as PrismaService);
    await expect(
      service.postInTransaction(
        {
          ledgerTransaction: {
            findUnique: vi.fn().mockResolvedValue(existing),
          },
        } as never,
        { ...input, description: 'different' },
      ),
    ).rejects.toBeInstanceOf(ConflictException);
  });
});
