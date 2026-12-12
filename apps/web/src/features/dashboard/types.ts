export type User = {
  id: string;
  email: string;
  role: string;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
};
export type DashboardSummary = {
  currencies: {
    currency: string;
    totalReceivedMinor: string;
    receiptCount: number;
    months: { month: string; receivedMinor: string }[];
  }[];
  latestConfirmedAt: string | null;
};
export type Notification = { id: string; title: string; body: string; createdAt: string };
export type Wallet = {
  id: string;
  name: string;
  category: string;
  balanceMinor: string;
  currency: string;
};
export type Rule = {
  id: string;
  name: string;
  method: string;
  priority: number;
  isActive: boolean;
};
export type Beneficiary = {
  id: string;
  name: string;
  category: string;
  bankName: string | null;
  accountName: string | null;
  accountNumberLast4: string | null;
  currency: string;
};
export type Collection = {
  id: string;
  status: string;
  accountName: string | null;
  accountNumber: string | null;
  accountNumberMasked: string | null;
  bankName: string | null;
  currency: string;
  provider: string | null;
};
export type DemoStatus = {
  enabled: boolean;
  provider: string;
  maxSalaryAmountMinor: string;
};
export type Kyc = { status: string; providerConfigured: boolean };
export type Transaction = {
  id: string;
  type: 'SALARY_RECEIPT' | 'WALLET_ALLOCATION' | 'BENEFICIARY_TRANSFER';
  status: string;
  reference: string;
  amountMinor: string;
  currency: string;
  createdAt: string;
  details: {
    executionId?: string | null;
    executionStatus?: string | null;
    beneficiaryName?: string;
    destinationName?: string;
    requiresReconciliation?: boolean;
  };
};
export type TransactionPage = {
  items: Transaction[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
};
