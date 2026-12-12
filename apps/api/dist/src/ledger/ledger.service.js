var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, UnprocessableEntityException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
export function validateLedgerPosting(input) {
    if (!input.reference.trim() || !input.idempotencyKey.trim() || !input.description.trim())
        throw new UnprocessableEntityException('Ledger reference, idempotency key, and description are required');
    if (!/^[A-Z]{3}$/.test(input.currency))
        throw new UnprocessableEntityException('Ledger currency must be a three-letter uppercase code');
    if (input.entries.length < 2)
        throw new UnprocessableEntityException('A ledger transaction requires at least two entries');
    if (input.entries.some((entry) => !entry.ledgerAccountId || entry.amountMinor <= BigInt(0)))
        throw new UnprocessableEntityException('Ledger entries require an account and a positive integer amount');
    const debit = input.entries
        .filter((entry) => entry.direction === 'DEBIT')
        .reduce((sum, entry) => sum + entry.amountMinor, BigInt(0));
    const credit = input.entries
        .filter((entry) => entry.direction === 'CREDIT')
        .reduce((sum, entry) => sum + entry.amountMinor, BigInt(0));
    if (debit !== credit)
        throw new UnprocessableEntityException('Ledger debits and credits must balance');
}
let LedgerService = class LedgerService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async post(input) {
        validateLedgerPosting(input);
        return this.prisma.$transaction((tx) => this.postInTransaction(tx, input));
    }
    async postInTransaction(tx, input) {
        validateLedgerPosting(input);
        const existing = await tx.ledgerTransaction.findUnique({
            where: { idempotencyKey: input.idempotencyKey },
            include: { entries: true },
        });
        if (existing) {
            const signature = (entries) => entries
                .map((entry) => JSON.stringify([
                entry.ledgerAccountId,
                entry.direction,
                entry.amountMinor.toString(),
                entry.currency ?? input.currency,
            ]))
                .sort()
                .join('\n');
            const sameEntries = existing.entries.length === input.entries.length &&
                signature(existing.entries) ===
                    signature(input.entries.map((entry) => ({
                        ...entry,
                        currency: input.currency,
                    })));
            if (existing.reference === input.reference &&
                existing.description === input.description &&
                existing.currency === input.currency &&
                existing.splitExecutionId === (input.splitExecutionId ?? null) &&
                sameEntries)
                return existing;
            throw new ConflictException('Idempotency key was already used for a different ledger transaction');
        }
        const accountIds = [...new Set(input.entries.map((entry) => entry.ledgerAccountId))];
        const accounts = await tx.ledgerAccount.findMany({
            where: { id: { in: accountIds } },
            select: { id: true, currency: true },
        });
        if (accounts.length !== accountIds.length ||
            accounts.some((account) => account.currency !== input.currency))
            throw new UnprocessableEntityException('Every ledger entry must reference an existing account in the transaction currency');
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
};
LedgerService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], LedgerService);
export { LedgerService };
//# sourceMappingURL=ledger.service.js.map