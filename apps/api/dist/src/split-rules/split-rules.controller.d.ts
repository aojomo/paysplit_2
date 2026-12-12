import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { type CreateSplitRuleInput } from './split-rule.schemas.js';
import { SplitRulesService } from './split-rules.service.js';
export declare class SplitRulesController {
    private readonly rules;
    constructor(rules: SplitRulesService);
    list(user: AuthenticatedUser): Promise<{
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
    create(user: AuthenticatedUser, body: CreateSplitRuleInput): Promise<{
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
    update(user: AuthenticatedUser, id: string, body: CreateSplitRuleInput): Promise<{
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
    pause(user: AuthenticatedUser, id: string): Promise<{
        id: string;
        isActive: boolean;
    }>;
    resume(user: AuthenticatedUser, id: string): Promise<{
        id: string;
        isActive: boolean;
    }>;
    remove(user: AuthenticatedUser, id: string): Promise<{
        id: string;
        deleted: boolean;
    }>;
}
