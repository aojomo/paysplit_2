import { z } from 'zod';
import { type AuthenticatedUser } from '../auth/auth.guard.js';
import { DemoPaymentsService } from './demo-payments.service.js';
declare const salarySchema: z.ZodObject<{
    amountMinor: z.ZodString;
}, z.core.$strip>;
declare const outcomeSchema: z.ZodObject<{
    status: z.ZodEnum<{
        success: "success";
        failed: "failed";
    }>;
}, z.core.$strip>;
export declare class DemoPaymentsController {
    private readonly demo;
    constructor(demo: DemoPaymentsService);
    status(): {
        enabled: boolean;
        provider: import("./payment-provider.js").PaymentProviderName;
        maxSalaryAmountMinor: string;
    };
    createSalaryPayment(user: AuthenticatedUser, requestKey: string | undefined, body: z.infer<typeof salarySchema>): Promise<{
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
    simulateTransferOutcome(user: AuthenticatedUser, transferId: string, body: z.infer<typeof outcomeSchema>): Promise<({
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
}
export {};
