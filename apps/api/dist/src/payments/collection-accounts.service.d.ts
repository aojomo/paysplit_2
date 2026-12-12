import type { Prisma } from '../../generated/prisma/client.js';
import { CollectionAccountStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { PaystackClient, type PaystackDedicatedAccount } from './paystack.client.js';
import { type PaymentProvider } from './payment-provider.js';
export declare class CollectionAccountsService {
    private readonly prisma;
    private readonly paystack;
    private readonly provider;
    constructor(prisma: PrismaService, paystack: PaystackClient, provider: PaymentProvider);
    get(userId: string): Promise<{
        id: string;
        status: CollectionAccountStatus;
        accountName: string | null;
        accountNumber: string | null;
        accountNumberMasked: string | null;
        bankName: string | null;
        currency: string;
        provider: string | null;
    } | null>;
    provision(userId: string, input: {
        firstName: string;
        lastName: string;
        phone: string;
    }): Promise<{
        id: string;
        status: CollectionAccountStatus;
        accountName: string | null;
        accountNumber: string | null;
        accountNumberMasked: string | null;
        bankName: string | null;
        currency: string;
        provider: string | null;
    } | null>;
    applyAssignmentEvent(customerCode: string, success: boolean): Promise<boolean>;
    assignmentData(customerCode: string): Promise<{
        accountId: string;
        dva: null;
    } | {
        accountId: string;
        dva: PaystackDedicatedAccount;
    } | null>;
    applyAssignmentInTransaction(tx: Prisma.TransactionClient, accountId: string, dva: PaystackDedicatedAccount | null, success: boolean): Prisma.Prisma__CollectionAccountClient<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        provider: string | null;
        status: CollectionAccountStatus;
        providerAccountId: string | null;
        providerCustomerCode: string | null;
        accountName: string | null;
        accountNumberCiphertext: string | null;
        accountNumberLast4: string | null;
        bankName: string | null;
        currency: string;
        isActive: boolean;
        ledgerAccountId: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: Prisma.GlobalOmitConfig | undefined;
    }>;
    private activate;
    private activateDemo;
}
