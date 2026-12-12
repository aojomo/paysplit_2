import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { type CreateBeneficiaryInput } from './beneficiary.schemas.js';
import { BeneficiariesService } from './beneficiaries.service.js';
export declare class BeneficiariesController {
    private readonly service;
    constructor(service: BeneficiariesService);
    list(user: AuthenticatedUser): import("../../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
        id: string;
        createdAt: Date;
        accountName: string | null;
        accountNumberLast4: string | null;
        bankName: string | null;
        currency: string;
        name: string;
        category: string;
        bankCode: string | null;
        narration: string | null;
    }[]>;
    create(user: AuthenticatedUser, body: CreateBeneficiaryInput): Promise<{
        id: string;
        createdAt: Date;
        accountName: string | null;
        accountNumberLast4: string | null;
        bankName: string | null;
        currency: string;
        name: string;
        category: string;
        isArchived: boolean;
        bankCode: string | null;
        narration: string | null;
    }>;
    archive(user: AuthenticatedUser, id: string): Promise<{
        id: string;
        archived: boolean;
    }>;
}
