import { apiRequest } from '@/lib/api/client';

export type AdminOverview = {
  metrics: { totalUsers: number; verifiedUsers: number; pendingVerifications: number; salaryPaidMinor: string; salaryPaidCurrency: string };
  recentUsers: Array<{ id: string; email: string; name: string | null; country: string | null; joinedAt: string; kycStatus: string }>;
  recentSalaryReceipts: Array<{ id: string; reference: string; userEmail: string; userName: string | null; amountMinor: string; currency: string; status: string; confirmedAt: string }>;
};
export type AdminUsers = { items: Array<{ id: string; email: string; name: string | null; country: string | null; joinedAt: string; kycStatus: string; salaryAccount: { bankName: string | null; accountLast4: string | null; status: string } | null; lastSalary: { amountMinor: string; currency: string; receivedAt: string } | null; totalPaid: Array<{currency:string;amountMinor:string}> }>; page: number; limit: number; total: number; verifiedTotal: number; pendingTotal: number; hasMore: boolean };
export type AdminUser = { id: string; email: string; name: string | null; country: string | null; phone: string | null; joinedAt: string; kyc: Array<{ id: string; provider: string; status: string; identityType: string | null; failureCode: string | null; startedAt: string | null; completedAt: string | null }>; collectionAccount: { bankName: string | null; accountName: string | null; accountLast4: string | null; currency: string; status: string } | null; latestSalary: { amountMinor: string; currency: string; receivedAt: string } | null; wallets: Array<{ id: string; name: string; category: string; balanceMinor: string; targetMinor: string | null; currency: string; createdAt: string }>; beneficiaries: Array<{ id: string; name: string; bankName: string | null; accountLast4: string | null; category: string; currency: string; nextSplit: string | null }>; splitRules: Array<{ id: string; name: string; method: string; fixedMinor: string | null; percentageBps: number | null; isActive: boolean; destinationName: string; destinationCategory: string | null; bankName: string | null; createdAt: string }>; counts: { activeWallets: number; beneficiaries: number; activeSplitRules: number } };
export type AdminActivity = { items: Array<Record<string, string | number | null | undefined>>; page: number; limit: number; total: number; hasMore: boolean };

export const adminRequest = <T>(path: string) => apiRequest<T>(path);
export const money = (minor: string | null | undefined, currency = 'NGN') => {
  if (!minor) return '—';
  const value = BigInt(minor);
  const major = value / 100n;
  const fraction = (value % 100n).toString().padStart(2, '0');
  return `${currency} ${major.toLocaleString('en-NG')}.${fraction}`;
};
export const dateTime = (value: string | null | undefined) => value ? new Date(value).toLocaleString('en-NG', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
