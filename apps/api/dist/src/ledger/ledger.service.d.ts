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
export declare function validateLedgerPosting(input: PostLedgerTransaction): void;
export declare class LedgerService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    post(input: PostLedgerTransaction): Promise<{
        entries: {
            id: string;
            createdAt: Date;
            currency: string;
            ledgerAccountId: string;
            amountMinor: bigint;
            ledgerTransactionId: string;
            direction: LedgerDirection;
        }[];
    } & {
        id: string;
        createdAt: Date;
        currency: string;
        description: string;
        idempotencyKey: string;
        splitExecutionId: string | null;
        reference: string;
    }>;
    postInTransaction(tx: Prisma.TransactionClient, input: PostLedgerTransaction): Promise<{
        entries: {
            id: string;
            createdAt: Date;
            currency: string;
            ledgerAccountId: string;
            amountMinor: bigint;
            ledgerTransactionId: string;
            direction: LedgerDirection;
        }[];
    } & {
        id: string;
        createdAt: Date;
        currency: string;
        description: string;
        idempotencyKey: string;
        splitExecutionId: string | null;
        reference: string;
    }>;
}
