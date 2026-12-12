import { z } from 'zod';
import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { CollectionAccountsService } from './collection-accounts.service.js';
declare const provisionSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    phone: z.ZodString;
}, z.core.$strip>;
export declare class CollectionAccountsController {
    private readonly service;
    constructor(service: CollectionAccountsService);
    get(user: AuthenticatedUser): Promise<{
        id: string;
        status: import("../../generated/prisma/enums.js").CollectionAccountStatus;
        accountName: string | null;
        accountNumber: string | null;
        accountNumberMasked: string | null;
        bankName: string | null;
        currency: string;
        provider: string | null;
    } | null>;
    provision(user: AuthenticatedUser, body: z.infer<typeof provisionSchema>): Promise<{
        id: string;
        status: import("../../generated/prisma/enums.js").CollectionAccountStatus;
        accountName: string | null;
        accountNumber: string | null;
        accountNumberMasked: string | null;
        bankName: string | null;
        currency: string;
        provider: string | null;
    } | null>;
}
export {};
