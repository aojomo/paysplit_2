import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateBeneficiaryInput } from './beneficiary.schemas.js';
export declare class BeneficiariesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, input: CreateBeneficiaryInput): Promise<{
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
    list(userId: string): import("../../generated/prisma/internal/prismaNamespace.js").PrismaPromise<{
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
    archive(userId: string, id: string): Promise<{
        id: string;
        archived: boolean;
    }>;
}
