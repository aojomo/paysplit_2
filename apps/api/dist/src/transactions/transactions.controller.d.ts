import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { SplitExecutionService } from '../payments/split-execution.service.js';
import { TransactionsService } from './transactions.service.js';
export declare class TransactionsController {
    private readonly transactions;
    private readonly executions;
    constructor(transactions: TransactionsService, executions: SplitExecutionService);
    list(user: AuthenticatedUser, page?: number, limit?: number, type?: string, status?: string, search?: string): Promise<{
        items: ({
            id: string;
            type: "SALARY_RECEIPT";
            status: import("../../generated/prisma/enums.js").PaymentStatus;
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
            status: import("../../generated/prisma/enums.js").SplitAllocationStatus;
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
            status: import("../../generated/prisma/enums.js").TransferStatus;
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
    get(user: AuthenticatedUser, id: string): Promise<{
        id: string;
        type: "SALARY_RECEIPT";
        status: import("../../generated/prisma/enums.js").PaymentStatus;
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
                destinationType: import("../../generated/prisma/enums.js").SplitDestinationType;
                destinationId: string;
                destinationName: string;
                status: import("../../generated/prisma/enums.js").SplitAllocationStatus;
                requestedMinor: string;
                allocatedMinor: string;
                reason: string | null;
                ledgerReference: string | undefined;
                transferId: string | undefined;
                transferStatus: import("../../generated/prisma/enums.js").TransferStatus | undefined;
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
        status: import("../../generated/prisma/enums.js").SplitAllocationStatus;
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
        status: import("../../generated/prisma/enums.js").TransferStatus;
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
            paymentStatus: import("../../generated/prisma/enums.js").PaymentStatus;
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
    runNow(user: AuthenticatedUser, receiptId: string): Promise<{
        id: string;
        status: import("../../generated/prisma/enums.js").SplitExecutionStatus;
        trigger: string;
        salaryAmountMinor: string;
        allocatedMinor: string;
        remainingMinor: string;
        currency: string;
        startedAt: Date;
        completedAt: Date | null;
        receipt: {
            id: string;
            reference: string | null;
            confirmedAt: Date;
        };
        allocations: {
            id: string;
            ruleId: string | null;
            destinationType: import("../../generated/prisma/enums.js").SplitDestinationType;
            destinationId: string;
            destinationName: string;
            method: import("../../generated/prisma/enums.js").SplitMethod;
            requestedMinor: string;
            allocatedMinor: string;
            status: import("../../generated/prisma/enums.js").SplitAllocationStatus;
            reason: string | null;
            transfer: {
                id: string;
                status: import("../../generated/prisma/enums.js").TransferStatus;
                reference: string | null;
            } | null;
        }[];
    }>;
    reconcile(user: AuthenticatedUser, transferId: string): Promise<({
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            provider: string;
            status: import("../../generated/prisma/enums.js").PaymentStatus;
            currency: string;
            kind: import("../../generated/prisma/enums.js").PaymentKind;
            providerPaymentId: string | null;
            idempotencyKey: string;
            amountMinor: bigint;
            confirmedAt: Date | null;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        providerReference: string | null;
        status: import("../../generated/prisma/enums.js").TransferStatus;
        beneficiaryId: string;
        paymentId: string;
        splitExecutionId: string | null;
        providerTransferId: string | null;
        requiresReconciliation: boolean;
        lastReconciledAt: Date | null;
        ledgerTransactionId: string | null;
        settlementLedgerTransactionId: string | null;
        splitAllocationId: string | null;
    }) | null>;
}
