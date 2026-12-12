export type Wallet = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  targetMinor: string | null;
  balanceMinor: string;
  currency: string;
  createdAt: string;
};

export type WalletActivity = {
  id: string;
  reference: string;
  description: string;
  amountMinor: string;
  currency: string;
  direction: 'CREDIT' | 'DEBIT';
  status: string | null;
  createdAt: string;
};

export type WalletActivityPage = {
  items: WalletActivity[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
};

export type Beneficiary = {
  id: string;
  name: string;
  category: string;
  bankCode: string | null;
  bankName: string | null;
  accountName: string | null;
  accountNumberLast4: string | null;
  narration: string | null;
  currency: string;
  createdAt: string;
};
