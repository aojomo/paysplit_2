export type TransactionAllocation = {
  id: string;
  destinationType: string;
  destinationName: string;
  status: string;
  requestedMinor: string;
  allocatedMinor: string;
  reason: string | null;
  transferStatus: string | null;
  transferReference: string | null;
};
export type TransactionDetails = {
  executionStatus?: string;
  requiresReconciliation?: boolean;
  provider?: string;
  simulated?: boolean;
  beneficiaryName?: string;
  beneficiaryId?: string;
  destinationName?: string;
  salaryReference?: string;
  beneficiary?: {
    name: string;
    accountNumberLast4: string;
    bankName: string;
  };
  allocations?: TransactionAllocation[];
};
export type Transaction = {
  id: string;
  type: string;
  status: string;
  reference: string;
  amountMinor: string;
  currency: string;
  createdAt: string;
  details: TransactionDetails;
};
export type TransactionPageData = {
  items: Transaction[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
};
