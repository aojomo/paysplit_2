import { PaymentStatus, SplitAllocationStatus, SplitDestinationType, TransferStatus } from '../../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
export type TransactionFilters = {
    page: number;
    limit: number;
    type?: 'SALARY_RECEIPT' | 'WALLET_ALLOCATION' | 'BENEFICIARY_TRANSFER';
    status?: string;
    search?: string;
};
export declare class TransactionsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(userId: string, filters: TransactionFilters): Promise<{
        items: ({
            id: string;
            type: "SALARY_RECEIPT";
            status: PaymentStatus;
            reference: string;
            amountMinor: string;
            currency: string;
            createdAt: Date;
            details: {
                paymentId: string;
                executionId: string | null;
                executionStatus: import("../../generated/prisma/enums.js").SplitExecutionStatus | null;
            };
        } | {
            id: string;
            type: "WALLET_ALLOCATION";
            status: SplitAllocationStatus;
            reference: string;
            amountMinor: string;
            currency: string;
            createdAt: Date;
            details: {
                destinationId: string;
                destinationName: string;
                requestedMinor: string;
                reason: string | null;
                executionId: string;
                salaryReceiptId: string;
                salaryReference: string | null;
            };
        } | {
            id: string;
            type: "BENEFICIARY_TRANSFER";
            status: TransferStatus;
            reference: string;
            amountMinor: string;
            currency: string;
            createdAt: Date;
            details: {
                beneficiaryId: string;
                beneficiaryName: string;
                executionId: string | null;
                salaryReceiptId: string | null;
                salaryReference: string | null;
                transferCode: string | null;
                requiresReconciliation: boolean;
                ledgerTransactionId: string | null;
                settlementLedgerTransactionId: string | null;
            };
        })[];
        page: number;
        limit: number;
        total: number;
        hasMore: boolean;
    }>;
    get(userId: string, id: string): Promise<{
        id: string;
        type: "SALARY_RECEIPT";
        status: PaymentStatus;
        reference: string;
        amountMinor: string;
        currency: string;
        createdAt: Date;
        details: {
            paymentId: string;
            executionId: string | null;
            executionStatus: import("../../generated/prisma/enums.js").SplitExecutionStatus | null;
            provider: string;
            providerPaymentId: string | null;
            collectionAccount: {
                id: string;
                status: import("../../generated/prisma/enums.js").CollectionAccountStatus;
            };
            allocations: {
                id: string;
                destinationType: SplitDestinationType;
                destinationId: string;
                destinationName: string;
                status: SplitAllocationStatus;
                requestedMinor: string;
                allocatedMinor: string;
                reason: string | null;
                ledgerReference: string | undefined;
                transferId: string | undefined;
                transferStatus: TransferStatus | undefined;
                transferReference: string | null | undefined;
            }[];
            destinationId?: undefined;
            destinationName?: undefined;
            requestedMinor?: undefined;
            reason?: undefined;
            salaryReceiptId?: undefined;
            salaryReference?: undefined;
            method?: undefined;
            rule?: undefined;
            ledgerTransactionId?: undefined;
            ledgerReference?: undefined;
            beneficiaryId?: undefined;
            beneficiaryName?: undefined;
            transferCode?: undefined;
            requiresReconciliation?: undefined;
            settlementLedgerTransactionId?: undefined;
            paymentStatus?: undefined;
            beneficiary?: undefined;
        };
    } | {
        id: string;
        type: "WALLET_ALLOCATION";
        status: SplitAllocationStatus;
        reference: string;
        amountMinor: string;
        currency: string;
        createdAt: Date;
        details: {
            destinationId: string;
            destinationName: string;
            requestedMinor: string;
            reason: string | null;
            executionId: string;
            salaryReceiptId: string;
            salaryReference: string | null;
            method: import("../../generated/prisma/enums.js").SplitMethod;
            rule: string | null;
            ledgerTransactionId: string | null;
            ledgerReference: string | undefined;
            executionStatus: import("../../generated/prisma/enums.js").SplitExecutionStatus;
            paymentId?: undefined;
            provider?: undefined;
            providerPaymentId?: undefined;
            collectionAccount?: undefined;
            allocations?: undefined;
            beneficiaryId?: undefined;
            beneficiaryName?: undefined;
            transferCode?: undefined;
            requiresReconciliation?: undefined;
            settlementLedgerTransactionId?: undefined;
            paymentStatus?: undefined;
            beneficiary?: undefined;
        };
    } | {
        id: string;
        type: "BENEFICIARY_TRANSFER";
        status: TransferStatus;
        reference: string;
        amountMinor: string;
        currency: string;
        createdAt: Date;
        details: {
            beneficiaryId: string;
            beneficiaryName: string;
            executionId: string | null;
            salaryReceiptId: string | null;
            salaryReference: string | null;
            transferCode: string | null;
            requiresReconciliation: boolean;
            ledgerTransactionId: string | null;
            settlementLedgerTransactionId: string | null;
            paymentStatus: PaymentStatus;
            beneficiary: {
                id: string;
                name: string;
                accountNumberLast4: string | null;
                bankName: string | null;
            };
            executionStatus: import("../../generated/prisma/enums.js").SplitExecutionStatus | undefined;
            paymentId?: undefined;
            provider?: undefined;
            providerPaymentId?: undefined;
            collectionAccount?: undefined;
            allocations?: undefined;
            destinationId?: undefined;
            destinationName?: undefined;
            requestedMinor?: undefined;
            reason?: undefined;
            method?: undefined;
            rule?: undefined;
            ledgerReference?: undefined;
        };
    }>;
    private reference;
}
