import * as runtime from "@prisma/client/runtime/client";
export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export const PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export const PrismaClientValidationError = runtime.PrismaClientValidationError;
export const sql = runtime.sqltag;
export const empty = runtime.empty;
export const join = runtime.join;
export const raw = runtime.raw;
export const Sql = runtime.Sql;
export const Decimal = runtime.Decimal;
export const getExtensionContext = runtime.Extensions.getExtensionContext;
export const prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    UserProfile: 'UserProfile',
    KYCVerification: 'KYCVerification',
    CollectionAccount: 'CollectionAccount',
    Wallet: 'Wallet',
    Beneficiary: 'Beneficiary',
    SplitRule: 'SplitRule',
    Payment: 'Payment',
    SalaryReceipt: 'SalaryReceipt',
    SplitExecution: 'SplitExecution',
    Transfer: 'Transfer',
    LedgerAccount: 'LedgerAccount',
    LedgerTransaction: 'LedgerTransaction',
    SplitAllocation: 'SplitAllocation',
    LedgerEntry: 'LedgerEntry',
    WebhookEvent: 'WebhookEvent',
    Notification: 'Notification',
    AuditLog: 'AuditLog'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    authUserId: 'authUserId',
    email: 'email',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const UserProfileScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    firstName: 'firstName',
    lastName: 'lastName',
    phone: 'phone',
    country: 'country',
    salaryNotifications: 'salaryNotifications',
    transferNotifications: 'transferNotifications',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const KYCVerificationScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    provider: 'provider',
    providerReference: 'providerReference',
    status: 'status',
    identityType: 'identityType',
    consentedAt: 'consentedAt',
    failureCode: 'failureCode',
    startedAt: 'startedAt',
    completedAt: 'completedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const CollectionAccountScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    provider: 'provider',
    providerAccountId: 'providerAccountId',
    providerCustomerCode: 'providerCustomerCode',
    status: 'status',
    accountName: 'accountName',
    accountNumberCiphertext: 'accountNumberCiphertext',
    accountNumberLast4: 'accountNumberLast4',
    bankName: 'bankName',
    currency: 'currency',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    ledgerAccountId: 'ledgerAccountId'
};
export const WalletScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    name: 'name',
    category: 'category',
    description: 'description',
    targetMinor: 'targetMinor',
    currency: 'currency',
    isArchived: 'isArchived',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    ledgerAccountId: 'ledgerAccountId'
};
export const BeneficiaryScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    name: 'name',
    category: 'category',
    bankCode: 'bankCode',
    bankName: 'bankName',
    accountName: 'accountName',
    accountNumberCiphertext: 'accountNumberCiphertext',
    accountNumberLast4: 'accountNumberLast4',
    providerRecipientCode: 'providerRecipientCode',
    narration: 'narration',
    currency: 'currency',
    isArchived: 'isArchived',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    ledgerAccountId: 'ledgerAccountId'
};
export const SplitRuleScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    name: 'name',
    method: 'method',
    fixedMinor: 'fixedMinor',
    percentageBps: 'percentageBps',
    priority: 'priority',
    isActive: 'isActive',
    walletId: 'walletId',
    beneficiaryId: 'beneficiaryId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const PaymentScalarFieldEnum = {
    id: 'id',
    provider: 'provider',
    kind: 'kind',
    providerPaymentId: 'providerPaymentId',
    idempotencyKey: 'idempotencyKey',
    amountMinor: 'amountMinor',
    currency: 'currency',
    status: 'status',
    confirmedAt: 'confirmedAt',
    metadata: 'metadata',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const SalaryReceiptScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    collectionAccountId: 'collectionAccountId',
    paymentId: 'paymentId',
    providerEventId: 'providerEventId',
    amountMinor: 'amountMinor',
    currency: 'currency',
    confirmedAt: 'confirmedAt',
    createdAt: 'createdAt'
};
export const SplitExecutionScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    salaryReceiptId: 'salaryReceiptId',
    idempotencyKey: 'idempotencyKey',
    status: 'status',
    salaryAmountMinor: 'salaryAmountMinor',
    allocatedMinor: 'allocatedMinor',
    remainingMinor: 'remainingMinor',
    currency: 'currency',
    trigger: 'trigger',
    startedAt: 'startedAt',
    completedAt: 'completedAt'
};
export const TransferScalarFieldEnum = {
    id: 'id',
    beneficiaryId: 'beneficiaryId',
    paymentId: 'paymentId',
    splitExecutionId: 'splitExecutionId',
    status: 'status',
    providerTransferId: 'providerTransferId',
    providerReference: 'providerReference',
    requiresReconciliation: 'requiresReconciliation',
    lastReconciledAt: 'lastReconciledAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    ledgerTransactionId: 'ledgerTransactionId',
    settlementLedgerTransactionId: 'settlementLedgerTransactionId',
    splitAllocationId: 'splitAllocationId'
};
export const LedgerAccountScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    name: 'name',
    type: 'type',
    currency: 'currency',
    createdAt: 'createdAt'
};
export const LedgerTransactionScalarFieldEnum = {
    id: 'id',
    reference: 'reference',
    idempotencyKey: 'idempotencyKey',
    description: 'description',
    currency: 'currency',
    createdAt: 'createdAt',
    splitExecutionId: 'splitExecutionId'
};
export const SplitAllocationScalarFieldEnum = {
    id: 'id',
    splitExecutionId: 'splitExecutionId',
    ruleId: 'ruleId',
    destinationType: 'destinationType',
    destinationId: 'destinationId',
    destinationName: 'destinationName',
    method: 'method',
    requestedMinor: 'requestedMinor',
    allocatedMinor: 'allocatedMinor',
    status: 'status',
    reason: 'reason',
    ledgerTransactionId: 'ledgerTransactionId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const LedgerEntryScalarFieldEnum = {
    id: 'id',
    ledgerTransactionId: 'ledgerTransactionId',
    ledgerAccountId: 'ledgerAccountId',
    direction: 'direction',
    amountMinor: 'amountMinor',
    currency: 'currency',
    createdAt: 'createdAt'
};
export const WebhookEventScalarFieldEnum = {
    id: 'id',
    provider: 'provider',
    providerEventId: 'providerEventId',
    eventType: 'eventType',
    status: 'status',
    payload: 'payload',
    receivedAt: 'receivedAt',
    processedAt: 'processedAt',
    errorCode: 'errorCode'
};
export const NotificationScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    type: 'type',
    status: 'status',
    title: 'title',
    body: 'body',
    sentAt: 'sentAt',
    createdAt: 'createdAt'
};
export const AuditLogScalarFieldEnum = {
    id: 'id',
    actorId: 'actorId',
    action: 'action',
    entityType: 'entityType',
    entityId: 'entityId',
    requestId: 'requestId',
    details: 'details',
    createdAt: 'createdAt'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const NullableJsonNullValueInput = {
    DbNull: DbNull,
    JsonNull: JsonNull
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
export const JsonNullValueFilter = {
    DbNull: DbNull,
    JsonNull: JsonNull,
    AnyNull: AnyNull
};
export const defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map