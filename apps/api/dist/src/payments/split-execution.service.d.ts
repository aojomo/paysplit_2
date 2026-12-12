import { PaymentKind, PaymentStatus, SplitAllocationStatus, SplitDestinationType, SplitExecutionStatus, TransferStatus } from '../../generated/prisma/enums.js';
import type { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LedgerService } from '../ledger/ledger.service.js';
import { type PaystackTransfer } from './paystack.client.js';
import { type PaymentProvider, type PaymentProviderName } from './payment-provider.js';
type VerifiedSalary = {
    userId: string;
    collectionAccountId: string;
    providerPaymentId: string;
    reference: string;
    providerEventId: string;
    amountMinor: bigint;
    currency: 'NGN';
    confirmedAt: Date;
    provider?: PaymentProviderName;
    idempotencyKey?: string;
    trigger?: string;
};
export declare class SplitExecutionService {
    private readonly prisma;
    private readonly ledger;
    private readonly provider;
    constructor(prisma: PrismaService, ledger: LedgerService, provider: PaymentProvider);
    recordVerifiedSalary(tx: Prisma.TransactionClient, input: VerifiedSalary): Promise<string>;
    runNow(userId: string, receiptId: string): Promise<{
        id: string;
        status: SplitExecutionStatus;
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
            destinationType: SplitDestinationType;
            destinationId: string;
            destinationName: string;
            method: import("../../generated/prisma/enums.js").SplitMethod;
            requestedMinor: string;
            allocatedMinor: string;
            status: SplitAllocationStatus;
            reason: string | null;
            transfer: {
                id: string;
                status: TransferStatus;
                reference: string | null;
            } | null;
        }[];
    }>;
    dispatchPendingTransfers(executionId: string): Promise<void>;
    reconcileTransfer(userId: string, transferId: string): Promise<({
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            provider: string;
            status: PaymentStatus;
            currency: string;
            kind: PaymentKind;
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
        status: TransferStatus;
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
    applyTransferStatus(reference: string, status: 'success' | 'failed' | 'reversed', provider: PaystackTransfer, transaction?: Prisma.TransactionClient): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        providerReference: string | null;
        status: TransferStatus;
        beneficiaryId: string;
        paymentId: string;
        splitExecutionId: string | null;
        providerTransferId: string | null;
        requiresReconciliation: boolean;
        lastReconciledAt: Date | null;
        ledgerTransactionId: string | null;
        settlementLedgerTransactionId: string | null;
        splitAllocationId: string | null;
    }>;
    simulateMockTransferOutcome(userId: string, transferId: string, status: 'success' | 'failed'): Promise<({
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            provider: string;
            status: PaymentStatus;
            currency: string;
            kind: PaymentKind;
            providerPaymentId: string | null;
            idempotencyKey: string;
            amountMinor: bigint;
            confirmedAt: Date | null;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
        };
        splitAllocation: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: SplitAllocationStatus;
            method: import("../../generated/prisma/enums.js").SplitMethod;
            allocatedMinor: bigint;
            splitExecutionId: string;
            ledgerTransactionId: string | null;
            ruleId: string | null;
            destinationType: SplitDestinationType;
            destinationId: string;
            destinationName: string;
            requestedMinor: bigint;
            reason: string | null;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        providerReference: string | null;
        status: TransferStatus;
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
    private applyTransferStatusInTransaction;
    getExecution(userId: string, id: string): Promise<{
        id: string;
        status: SplitExecutionStatus;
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
            destinationType: SplitDestinationType;
            destinationId: string;
            destinationName: string;
            method: import("../../generated/prisma/enums.js").SplitMethod;
            requestedMinor: string;
            allocatedMinor: string;
            status: SplitAllocationStatus;
            reason: string | null;
            transfer: {
                id: string;
                status: TransferStatus;
                reference: string | null;
            } | null;
        }[];
    }>;
    private allocateInTransaction;
    private dispatchTransfer;
    private markReconciliationRequired;
    private reverseReservation;
    private releaseReservation;
    private recordRejectedTransfer;
    private finalizeExecutionIfReady;
}
export {};
