import { ConflictException, Injectable, UnprocessableEntityException } from '@nestjs/common';
import type { LedgerDirection } from '../../generated/prisma/enums.js';
import type { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

export type LedgerPosting = {
  ledgerAccountId: string;
  direction: LedgerDirection;
  amountMinor: bigint;
};
export type PostLedgerTransaction = {
  reference: string;
  idempotencyKey: string;
  description: string;
  currency: string;
  splitExecutionId?: string;
  entries: LedgerPosting[];
};

export function validateLedgerPosting(input: PostLedgerTransaction): void {
  if (!input.reference.trim() || !input.idempotencyKey.trim() || !input.description.trim())
    throw new UnprocessableEntityException(
      'Ledger reference, idempotency key, and description are required',
    );
  if (!/^[A-Z]{3}$/.test(input.currency))
    throw new UnprocessableEntityException('Ledger currency must be a three-letter uppercase code');
  if (input.entries.length < 2)
    throw new UnprocessableEntityException('A ledger transaction requires at least two entries');
  if (input.entries.some((entry) => !entry.ledgerAccountId || entry.amountMinor <= BigInt(0)))
    throw new UnprocessableEntityException(
      'Ledger entries require an account and a positive integer amount',
    );
  const debit = input.entries
    .filter((entry) => entry.direction === 'DEBIT')
    .reduce((sum, entry) => sum + entry.amountMinor, BigInt(0));
  const credit = input.entries
    .filter((entry) => entry.direction === 'CREDIT')
    .reduce((sum, entry) => sum + entry.amountMinor, BigInt(0));
  if (debit !== credit)
    throw new UnprocessableEntityException('Ledger debits and credits must balance');
}

@Injectable()
export class LedgerService {
  constructor(private readonly prisma: PrismaService) {}

  async post(input: PostLedgerTransaction) {
    validateLedgerPosting(input);
    return this.prisma.$transaction((tx) => this.postInTransaction(tx, input));
  }

  async postInTransaction(tx: Prisma.TransactionClient, input: PostLedgerTransaction) {
    validateLedgerPosting(input);
    const existing = await tx.ledgerTransaction.findUnique({
      where: { idempotencyKey: input.idempotencyKey },
      include: { entries: true },
    });
    if (existing) {
      // A repeated key is safe only when it describes the exact same posting.
      const signature = (
        entries: {
          ledgerAccountId: string;
          direction: LedgerDirection;
          amountMinor: bigint;
          currency?: string;
        }[],
      ) =>
        entries
          .map((entry) =>
            JSON.stringify([
              entry.ledgerAccountId,
              entry.direction,
              entry.amountMinor.toString(),
              entry.currency ?? input.currency,
            ]),
          )
          .sort()
          .join('\n');
      const sameEntries =
        existing.entries.length === input.entries.length &&
        signature(existing.entries) ===
          signature(
            input.entries.map((entry) => ({
              ...entry,
              currency: input.currency,
            })),
          );
      if (
        existing.reference === input.reference &&
        existing.description === input.description &&
        existing.currency === input.currency &&
        existing.splitExecutionId === (input.splitExecutionId ?? null) &&
        sameEntries
      )
        return existing;
      throw new ConflictException(
        'Idempotency key was already used for a different ledger transaction',
      );
    }
    const accountIds = [...new Set(input.entries.map((entry) => entry.ledgerAccountId))];
    const accounts = await tx.ledgerAccount.findMany({
      where: { id: { in: accountIds } },
      select: { id: true, currency: true },
    });
    if (
      accounts.length !== accountIds.length ||
      accounts.some((account) => account.currency !== input.currency)
    )
      throw new UnprocessableEntityException(
        'Every ledger entry must reference an existing account in the transaction currency',
      );
    // The transaction and nested entries commit with the caller's business transaction.
    return tx.ledgerTransaction.create({
      data: {
        reference: input.reference,
        idempotencyKey: input.idempotencyKey,
        description: input.description,
        currency: input.currency,
        splitExecutionId: input.splitExecutionId,
        entries: {
          create: input.entries.map((entry) => ({
            ...entry,
            currency: input.currency,
          })),
        },
      },
      include: { entries: true },
    });
  }
}
