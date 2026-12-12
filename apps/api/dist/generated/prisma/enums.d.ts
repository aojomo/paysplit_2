export declare const UserRole: {
    readonly CUSTOMER: "CUSTOMER";
    readonly ADMIN: "ADMIN";
};
export type UserRole = (typeof UserRole)[keyof typeof UserRole];
export declare const KycStatus: {
    readonly NOT_STARTED: "NOT_STARTED";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly REVIEW: "REVIEW";
    readonly REQUIRED: "REQUIRED";
    readonly APPROVED: "APPROVED";
    readonly REJECTED: "REJECTED";
    readonly PENDING: "PENDING";
    readonly FAILED: "FAILED";
    readonly REQUIRES_REVIEW: "REQUIRES_REVIEW";
};
export type KycStatus = (typeof KycStatus)[keyof typeof KycStatus];
export declare const CollectionAccountStatus: {
    readonly PENDING: "PENDING";
    readonly ACTIVE: "ACTIVE";
    readonly FAILED: "FAILED";
};
export type CollectionAccountStatus = (typeof CollectionAccountStatus)[keyof typeof CollectionAccountStatus];
export declare const PaymentKind: {
    readonly SALARY_PAY_IN: "SALARY_PAY_IN";
    readonly BENEFICIARY_TRANSFER: "BENEFICIARY_TRANSFER";
    readonly WALLET_RETURN: "WALLET_RETURN";
};
export type PaymentKind = (typeof PaymentKind)[keyof typeof PaymentKind];
export declare const PaymentStatus: {
    readonly PENDING: "PENDING";
    readonly CONFIRMED: "CONFIRMED";
    readonly FAILED: "FAILED";
    readonly CANCELLED: "CANCELLED";
    readonly REVERSED: "REVERSED";
};
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
export declare const SplitMethod: {
    readonly FIXED: "FIXED";
    readonly PERCENTAGE: "PERCENTAGE";
};
export type SplitMethod = (typeof SplitMethod)[keyof typeof SplitMethod];
export declare const SplitExecutionStatus: {
    readonly PROCESSING: "PROCESSING";
    readonly COMPLETED: "COMPLETED";
    readonly PARTIALLY_COMPLETED: "PARTIALLY_COMPLETED";
    readonly FAILED: "FAILED";
    readonly BLOCKED: "BLOCKED";
};
export type SplitExecutionStatus = (typeof SplitExecutionStatus)[keyof typeof SplitExecutionStatus];
export declare const TransferStatus: {
    readonly PENDING: "PENDING";
    readonly PROCESSING: "PROCESSING";
    readonly SUCCEEDED: "SUCCEEDED";
    readonly FAILED: "FAILED";
    readonly REQUIRES_RECONCILIATION: "REQUIRES_RECONCILIATION";
    readonly REVERSED: "REVERSED";
};
export type TransferStatus = (typeof TransferStatus)[keyof typeof TransferStatus];
export declare const SplitAllocationStatus: {
    readonly SKIPPED: "SKIPPED";
    readonly PENDING: "PENDING";
    readonly PROCESSING: "PROCESSING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
    readonly REVERSED: "REVERSED";
    readonly REQUIRES_RECONCILIATION: "REQUIRES_RECONCILIATION";
};
export type SplitAllocationStatus = (typeof SplitAllocationStatus)[keyof typeof SplitAllocationStatus];
export declare const SplitDestinationType: {
    readonly WALLET: "WALLET";
    readonly BENEFICIARY: "BENEFICIARY";
};
export type SplitDestinationType = (typeof SplitDestinationType)[keyof typeof SplitDestinationType];
export declare const LedgerAccountType: {
    readonly COLLECTION: "COLLECTION";
    readonly WALLET: "WALLET";
    readonly BENEFICIARY_CLEARING: "BENEFICIARY_CLEARING";
    readonly PROVIDER_CLEARING: "PROVIDER_CLEARING";
};
export type LedgerAccountType = (typeof LedgerAccountType)[keyof typeof LedgerAccountType];
export declare const LedgerDirection: {
    readonly DEBIT: "DEBIT";
    readonly CREDIT: "CREDIT";
};
export type LedgerDirection = (typeof LedgerDirection)[keyof typeof LedgerDirection];
export declare const WebhookStatus: {
    readonly RECEIVED: "RECEIVED";
    readonly PROCESSED: "PROCESSED";
    readonly IGNORED: "IGNORED";
    readonly FAILED: "FAILED";
};
export type WebhookStatus = (typeof WebhookStatus)[keyof typeof WebhookStatus];
export declare const NotificationStatus: {
    readonly QUEUED: "QUEUED";
    readonly SENT: "SENT";
    readonly FAILED: "FAILED";
};
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus];
