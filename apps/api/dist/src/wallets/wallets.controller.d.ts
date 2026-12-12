import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { type CreateWalletInput, type UpdateWalletInput } from './wallet.schemas.js';
import { WalletsService } from './wallets.service.js';
export declare class WalletsController {
    private readonly wallets;
    constructor(wallets: WalletsService);
    list(user: AuthenticatedUser): Promise<{
        id: string;
        name: string;
        category: string;
        description: string | null;
        targetMinor: string | null;
        balanceMinor: string;
        currency: string;
        createdAt: Date;
    }[]>;
    activity(user: AuthenticatedUser, id: string, page?: number, limit?: number): Promise<{
        items: {
            id: string;
            reference: string;
            description: string;
            amountMinor: string;
            currency: string;
            direction: import("../../generated/prisma/enums.js").LedgerDirection;
            status: import("../../generated/prisma/enums.js").SplitAllocationStatus | null;
            createdAt: Date;
        }[];
        page: number;
        limit: number;
        total: number;
        hasMore: boolean;
    }>;
    create(user: AuthenticatedUser, body: CreateWalletInput): Promise<{
        id: string;
        name: string;
        category: string;
        description: string | null;
        targetMinor: string | null;
        balanceMinor: string;
        currency: string;
        createdAt: Date;
    }>;
    get(user: AuthenticatedUser, id: string): Promise<{
        id: string;
        name: string;
        category: string;
        description: string | null;
        targetMinor: string | null;
        balanceMinor: string;
        currency: string;
        createdAt: Date;
    }>;
    update(user: AuthenticatedUser, id: string, body: UpdateWalletInput): Promise<{
        id: string;
        name: string;
        category: string;
        description: string | null;
        targetMinor: string | null;
        balanceMinor: string;
        currency: string;
        createdAt: Date;
    }>;
    archive(user: AuthenticatedUser, id: string): Promise<{
        id: string;
        archived: boolean;
    }>;
}
