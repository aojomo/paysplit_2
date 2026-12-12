import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { AdminService } from './admin.service.js';
export declare class AdminController {
    private readonly admin;
    constructor(admin: AdminService);
    session(user: AuthenticatedUser): {
        id: string;
        email: string;
        role: import("../../generated/prisma/enums.js").UserRole;
        firstName: string | null;
        lastName: string | null;
    };
    overview(): Promise<{
        metrics: {
            totalUsers: number;
            verifiedUsers: number;
            pendingVerifications: number;
            salaryPaidMinor: string;
            salaryPaidCurrency: string;
        };
        recentUsers: {
            id: string;
            email: string;
            name: string | null;
            country: string | null;
            joinedAt: Date;
            kycStatus: import("../../generated/prisma/enums.js").KycStatus;
        }[];
        recentSalaryReceipts: {
            id: string;
            reference: string;
            userEmail: string;
            userName: string | null;
            amountMinor: string;
            currency: string;
            status: "CONFIRMED";
            confirmedAt: Date;
        }[];
    }>;
    users(page?: number, limit?: number, status?: string, search?: string): Promise<{
        items: {
            id: string;
            email: string;
            name: string | null;
            country: string | null;
            joinedAt: Date;
            kycStatus: import("../../generated/prisma/enums.js").KycStatus;
            salaryAccount: {
                bankName: string | null;
                accountLast4: string | null;
                status: import("../../generated/prisma/enums.js").CollectionAccountStatus;
            } | null;
            lastSalary: {
                amountMinor: string;
                currency: string;
                receivedAt: Date;
            } | null;
            totalPaid: {
                currency: string;
                amountMinor: string;
            }[];
            salaryReceiptCount: number;
        }[];
        page: number;
        limit: number;
        total: number;
        verifiedTotal: number;
        pendingTotal: number;
        hasMore: boolean;
    }>;
    user(id: string): Promise<{
        id: string;
        email: string;
        name: string | null;
        country: string | null;
        phone: string | null;
        joinedAt: Date;
        kyc: {
            id: string;
            provider: string;
            status: import("../../generated/prisma/enums.js").KycStatus;
            identityType: string | null;
            failureCode: string | null;
            startedAt: Date | null;
            completedAt: Date | null;
        }[];
        collectionAccount: {
            bankName: string | null;
            accountName: string | null;
            accountLast4: string | null;
            currency: string;
            status: import("../../generated/prisma/enums.js").CollectionAccountStatus;
        } | null;
        latestSalary: {
            amountMinor: string;
            currency: string;
            receivedAt: Date;
        } | null;
        wallets: {
            id: string;
            name: string;
            category: string;
            balanceMinor: string;
            targetMinor: string | null;
            currency: string;
            createdAt: Date;
        }[];
        beneficiaries: {
            id: string;
            name: string;
            bankName: string | null;
            accountLast4: string | null;
            category: string;
            currency: string;
            nextSplit: string | null;
            createdAt: Date;
        }[];
        splitRules: {
            id: string;
            name: string;
            method: import("../../generated/prisma/enums.js").SplitMethod;
            fixedMinor: string | null;
            percentageBps: number | null;
            isActive: boolean;
            destinationName: string;
            destinationCategory: string | null;
            bankName: string | null;
            createdAt: Date;
        }[];
        counts: {
            activeWallets: number;
            beneficiaries: number;
            activeSplitRules: number;
        };
    }>;
    activity(id: string, page?: number, limit?: number, tab?: string): Promise<{
        items: {
            id: string;
            provider: string;
            status: import("../../generated/prisma/enums.js").KycStatus;
            identityType: string | null;
            failureCode: string | null;
            startedAt: Date | null;
            completedAt: Date | null;
        }[] | {
            id: string;
            name: string;
            method: import("../../generated/prisma/enums.js").SplitMethod;
            fixedMinor: string | null;
            percentageBps: number | null;
            isActive: boolean;
            destinationName: string;
            destinationCategory: string | null;
            bankName: string | null;
            createdAt: Date;
        }[] | {
            accountLast4: string | null;
            accountNumberLast4: undefined;
            nextSplit: string | null;
            id: string;
            bankName: string | null;
            name: string;
            category: string;
            splitRule: {
                isActive: boolean;
            } | null;
        }[] | ({
            id: string;
            type: string;
            reference: string;
            destination: string;
            category: string;
            amountMinor: string;
            currency: string;
            status: import("../../generated/prisma/enums.js").PaymentStatus;
            createdAt: Date;
            direction: string;
        } | {
            id: string;
            type: string;
            reference: string;
            destination: string;
            category: import("../../generated/prisma/enums.js").SplitDestinationType;
            amountMinor: string;
            currency: string;
            status: import("../../generated/prisma/enums.js").SplitAllocationStatus;
            createdAt: Date;
            direction: string;
        } | {
            id: string;
            type: string;
            reference: string;
            destination: string;
            category: string;
            amountMinor: string;
            currency: string;
            status: import("../../generated/prisma/enums.js").TransferStatus;
            createdAt: Date;
            direction: string;
        })[];
        page: number;
        limit: number;
        total: number;
        hasMore: boolean;
        walletCount: number;
    }>;
}
