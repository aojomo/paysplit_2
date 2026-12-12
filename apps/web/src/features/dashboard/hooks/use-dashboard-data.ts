'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/api/client';
import type {
  Beneficiary,
  Collection,
  DashboardSummary,
  DemoStatus,
  Kyc,
  Notification,
  Rule,
  TransactionPage,
  User,
  Wallet,
} from '../types';

// Collect the dashboard's independent server state and mutations in one feature hook.
export function useDashboardData(search = '') {
  const cache = useQueryClient();
  const me = useQuery({ queryKey: ['me'], queryFn: () => apiRequest<User>('/auth/me') });
  const wallets = useQuery({
    queryKey: ['wallets'],
    queryFn: () => apiRequest<Wallet[]>('/wallets'),
  });
  const beneficiaries = useQuery({
    queryKey: ['beneficiaries'],
    queryFn: () => apiRequest<Beneficiary[]>('/beneficiaries'),
  });
  const rules = useQuery({
    queryKey: ['split-rules'],
    queryFn: () => apiRequest<Rule[]>('/split-rules'),
  });
  const collection = useQuery({
    queryKey: ['collection-account'],
    queryFn: () => apiRequest<Collection | null>('/collection-account'),
  });
  const kyc = useQuery({ queryKey: ['kyc-status'], queryFn: () => apiRequest<Kyc>('/kyc/status') });
  const transactions = useQuery({
    queryKey: ['transactions', 1, search],
    queryFn: () =>
      apiRequest<TransactionPage>(
        `/transactions?limit=10&page=1${search ? `&search=${encodeURIComponent(search)}` : ''}`,
      ),
  });
  const summary = useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: () => apiRequest<DashboardSummary>('/dashboard/summary'),
  });
  const demoStatus = useQuery({
    queryKey: ['demo-status'],
    queryFn: () => apiRequest<DemoStatus>('/demo/status'),
  });
  const notifications = useQuery({
    queryKey: ['notifications'],
    queryFn: () => apiRequest<Notification[]>('/notifications'),
  });
  const provision = useMutation({
    mutationFn: (identity: { firstName: string; lastName: string; phone: string }) =>
      apiRequest<Collection>('/collection-account', {
        method: 'POST',
        body: JSON.stringify(identity),
      }),
    onSuccess: async () =>
      Promise.all([
        cache.invalidateQueries({ queryKey: ['collection-account'] }),
        cache.invalidateQueries({ queryKey: ['me'] }),
      ]),
  });
  const run = useMutation({
    mutationFn: (receiptId: string) =>
      apiRequest(`/transactions/${receiptId}/run-now`, { method: 'POST' }),
    onSuccess: async () =>
      Promise.all([
        cache.invalidateQueries({ queryKey: ['transactions'] }),
        cache.invalidateQueries({ queryKey: ['wallets'] }),
      ]),
  });
  const pause = useMutation({
    mutationFn: (ruleId: string) => apiRequest(`/split-rules/${ruleId}/pause`, { method: 'PATCH' }),
    onSuccess: () => cache.invalidateQueries({ queryKey: ['split-rules'] }),
  });
  const simulateSalary = useMutation({
    mutationFn: (input: { amountMinor: string; idempotencyKey: string }) =>
      apiRequest('/demo/salary-payments', {
        method: 'POST',
        headers: { 'Idempotency-Key': input.idempotencyKey },
        body: JSON.stringify({ amountMinor: input.amountMinor }),
      }),
    onSuccess: async () =>
      Promise.all([
        cache.invalidateQueries({ queryKey: ['transactions'] }),
        cache.invalidateQueries({ queryKey: ['wallets'] }),
        cache.invalidateQueries({ queryKey: ['dashboard-summary'] }),
      ]),
  });

  return {
    me,
    wallets,
    beneficiaries,
    rules,
    collection,
    kyc,
    transactions,
    summary,
    demoStatus,
    notifications,
    provision,
    run,
    pause,
    simulateSalary,
  };
}
