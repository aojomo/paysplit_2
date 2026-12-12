import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateSplitRuleInput } from './split-rule.schemas.js';
export declare class SplitRulesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(userId: string): Promise<{
        fixedMinor: string | null;
        wallet: {
            id: string;
            name: string;
        } | null;
        beneficiary: {
            id: string;
            name: string;
        } | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        isActive: boolean;
        name: string;
        method: import("../../generated/prisma/enums.js").SplitMethod;
        percentageBps: number | null;
        priority: number;
        walletId: string | null;
        beneficiaryId: string | null;
    }[]>;
    create(userId: string, input: CreateSplitRuleInput): Promise<{
        fixedMinor: string | null;
        wallet: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            currency: string;
            ledgerAccountId: string | null;
            name: string;
            category: string;
            description: string | null;
            targetMinor: bigint | null;
            isArchived: boolean;
        } | null;
        beneficiary: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            accountName: string | null;
            accountNumberCiphertext: string | null;
            accountNumberLast4: string | null;
            bankName: string | null;
            currency: string;
            ledgerAccountId: string | null;
            name: string;
            category: string;
            isArchived: boolean;
            bankCode: string | null;
            providerRecipientCode: string | null;
            narration: string | null;
        } | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        isActive: boolean;
        name: string;
        method: import("../../generated/prisma/enums.js").SplitMethod;
        percentageBps: number | null;
        priority: number;
        walletId: string | null;
        beneficiaryId: string | null;
    }>;
    update(userId: string, id: string, input: CreateSplitRuleInput): Promise<{
        fixedMinor: string | null;
        wallet: {
            id: string;
            name: string;
        } | null;
        beneficiary: {
            id: string;
            name: string;
        } | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        isActive: boolean;
        name: string;
        method: import("../../generated/prisma/enums.js").SplitMethod;
        percentageBps: number | null;
        priority: number;
        walletId: string | null;
        beneficiaryId: string | null;
    }>;
    remove(userId: string, id: string): Promise<{
        id: string;
        deleted: boolean;
    }>;
    private assertDestinationOwned;
    pause(userId: string, id: string): Promise<{
        id: string;
        isActive: boolean;
    }>;
    resume(userId: string, id: string): Promise<{
        id: string;
        isActive: boolean;
    }>;
}
