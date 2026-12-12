import { PrismaService } from '../prisma/prisma.service.js';
import { type PaymentProvider } from './payment-provider.js';
import { SplitExecutionService } from './split-execution.service.js';
export declare const MAX_DEMO_SALARY_MINOR = 500000000n;
export declare class DemoPaymentsService {
    private readonly prisma;
    private readonly execution;
    private readonly provider;
    constructor(prisma: PrismaService, execution: SplitExecutionService, provider: PaymentProvider);
    status(): {
        enabled: boolean;
        provider: import("./payment-provider.js").PaymentProviderName;
        maxSalaryAmountMinor: string;
    };
    createSalaryPayment(userId: string, amountMinor: bigint, requestKey: string): Promise<{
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
    simulateTransferOutcome(userId: string, transferId: string, status: 'success' | 'failed'): Promise<({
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
        splitAllocation: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("../../generated/prisma/enums.js").SplitAllocationStatus;
            method: import("../../generated/prisma/enums.js").SplitMethod;
            allocatedMinor: bigint;
            splitExecutionId: string;
            ledgerTransactionId: string | null;
            ruleId: string | null;
            destinationType: import("../../generated/prisma/enums.js").SplitDestinationType;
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
    private findExisting;
    private returnExisting;
    private isIdempotencyConflict;
}
