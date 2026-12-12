import { KycStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { type KycProvider } from './kyc-provider.js';
export declare class KycService {
    private readonly prisma;
    private readonly provider;
    constructor(prisma: PrismaService, provider: KycProvider);
    profileBasics(userId: string): Promise<{
        phone: string | null;
        country: string;
    }>;
    saveProfileBasics(userId: string, input: {
        country: string;
        phone: string;
    }): Promise<{
        phone: string | null;
        country: string;
    }>;
    status(userId: string): Promise<{
        providerConfigured: boolean;
        id: string;
        updatedAt: Date;
        provider: string;
        status: KycStatus;
        identityType: string | null;
        consentedAt: Date | null;
        failureCode: string | null;
        startedAt: Date | null;
        completedAt: Date | null;
    } | {
        providerConfigured: boolean;
        id: null;
        provider: null;
        status: "NOT_STARTED";
        identityType: null;
        failureCode: null;
        consentedAt: null;
        startedAt: null;
        completedAt: null;
        updatedAt: null;
    }>;
    submit(userId: string, identityType: string): Promise<{
        id: string;
        status: KycStatus;
        identityType: string | null;
        provider: string;
        providerReference: string | null;
        widget: import("./kyc-provider.js").KycWidgetConfig;
    }>;
    refresh(userId: string, verificationId: string): Promise<{
        providerConfigured: boolean;
        id: string;
        updatedAt: Date;
        provider: string;
        status: KycStatus;
        identityType: string | null;
        consentedAt: Date | null;
        failureCode: string | null;
        startedAt: Date | null;
        completedAt: Date | null;
    } | {
        providerConfigured: boolean;
        id: null;
        provider: null;
        status: "NOT_STARTED";
        identityType: null;
        failureCode: null;
        consentedAt: null;
        startedAt: null;
        completedAt: null;
        updatedAt: null;
    }>;
    handleWebhook(rawBody: Buffer, signature: string | undefined): Promise<{
        accepted: boolean;
        ignored: boolean;
        duplicate?: undefined;
    } | {
        accepted: boolean;
        duplicate: boolean;
        ignored?: undefined;
    }>;
    private applyOutcome;
    private applyOutcomeInTransaction;
}
