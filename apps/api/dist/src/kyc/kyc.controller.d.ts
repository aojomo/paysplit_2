import { z } from 'zod';
import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { KycService } from './kyc.service.js';
declare const submissionSchema: z.ZodObject<{
    consent: z.ZodLiteral<true>;
    identityType: z.ZodEnum<{
        NIN: "NIN";
        BVN: "BVN";
        PASSPORT: "PASSPORT";
        DRIVERS_LICENSE: "DRIVERS_LICENSE";
    }>;
}, z.core.$strip>;
declare const profileBasicsSchema: z.ZodObject<{
    country: z.ZodLiteral<"NG">;
    phone: z.ZodString;
}, z.core.$strip>;
export declare class KycController {
    private readonly service;
    constructor(service: KycService);
    status(user: AuthenticatedUser): Promise<{
        providerConfigured: boolean;
        id: string;
        updatedAt: Date;
        provider: string;
        status: import("../../generated/prisma/enums.js").KycStatus;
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
    profile(user: AuthenticatedUser): Promise<{
        phone: string | null;
        country: string;
    }>;
    saveProfile(user: AuthenticatedUser, body: z.infer<typeof profileBasicsSchema>): Promise<{
        phone: string | null;
        country: string;
    }>;
    submit(user: AuthenticatedUser, body: z.infer<typeof submissionSchema>): Promise<{
        id: string;
        status: import("../../generated/prisma/enums.js").KycStatus;
        identityType: string | null;
        provider: string;
        providerReference: string | null;
        widget: import("./kyc-provider.js").KycWidgetConfig;
    }>;
    refresh(user: AuthenticatedUser, id: string): Promise<{
        providerConfigured: boolean;
        id: string;
        updatedAt: Date;
        provider: string;
        status: import("../../generated/prisma/enums.js").KycStatus;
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
}
export {};
