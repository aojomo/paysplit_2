export const UserRole = {
    CUSTOMER: 'CUSTOMER',
    ADMIN: 'ADMIN'
};
export const KycStatus = {
    NOT_STARTED: 'NOT_STARTED',
    IN_PROGRESS: 'IN_PROGRESS',
    REVIEW: 'REVIEW',
    REQUIRED: 'REQUIRED',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    PENDING: 'PENDING',
    FAILED: 'FAILED',
    REQUIRES_REVIEW: 'REQUIRES_REVIEW'
};
export const CollectionAccountStatus = {
    PENDING: 'PENDING',
    ACTIVE: 'ACTIVE',
    FAILED: 'FAILED'
};
export const PaymentKind = {
    SALARY_PAY_IN: 'SALARY_PAY_IN',
    BENEFICIARY_TRANSFER: 'BENEFICIARY_TRANSFER',
    WALLET_RETURN: 'WALLET_RETURN'
};
export const PaymentStatus = {
    PENDING: 'PENDING',
    CONFIRMED: 'CONFIRMED',
    FAILED: 'FAILED',
    CANCELLED: 'CANCELLED',
    REVERSED: 'REVERSED'
};
export const SplitMethod = {
    FIXED: 'FIXED',
    PERCENTAGE: 'PERCENTAGE'
};
export const SplitExecutionStatus = {
    PROCESSING: 'PROCESSING',
    COMPLETED: 'COMPLETED',
    PARTIALLY_COMPLETED: 'PARTIALLY_COMPLETED',
    FAILED: 'FAILED',
    BLOCKED: 'BLOCKED'
};
export const TransferStatus = {
    PENDING: 'PENDING',
    PROCESSING: 'PROCESSING',
    SUCCEEDED: 'SUCCEEDED',
    FAILED: 'FAILED',
    REQUIRES_RECONCILIATION: 'REQUIRES_RECONCILIATION',
    REVERSED: 'REVERSED'
};
export const SplitAllocationStatus = {
    SKIPPED: 'SKIPPED',
    PENDING: 'PENDING',
    PROCESSING: 'PROCESSING',
    COMPLETED: 'COMPLETED',
    FAILED: 'FAILED',
    REVERSED: 'REVERSED',
    REQUIRES_RECONCILIATION: 'REQUIRES_RECONCILIATION'
};
export const SplitDestinationType = {
    WALLET: 'WALLET',
    BENEFICIARY: 'BENEFICIARY'
};
export const LedgerAccountType = {
    COLLECTION: 'COLLECTION',
    WALLET: 'WALLET',
    BENEFICIARY_CLEARING: 'BENEFICIARY_CLEARING',
    PROVIDER_CLEARING: 'PROVIDER_CLEARING'
};
export const LedgerDirection = {
    DEBIT: 'DEBIT',
    CREDIT: 'CREDIT'
};
export const WebhookStatus = {
    RECEIVED: 'RECEIVED',
    PROCESSED: 'PROCESSED',
    IGNORED: 'IGNORED',
    FAILED: 'FAILED'
};
export const NotificationStatus = {
    QUEUED: 'QUEUED',
    SENT: 'SENT',
    FAILED: 'FAILED'
};
//# sourceMappingURL=enums.js.map