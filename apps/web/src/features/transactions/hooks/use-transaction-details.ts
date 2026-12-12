'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/api/client';
import {
  getTransaction,
  reconcileTransfer,
  runSalaryAllocation,
  simulateTransferOutcome,
} from '../services/transactions.service';

export function useTransactionDetails(id: string) {
  const cache = useQueryClient();
  const transaction = useQuery({
    queryKey: ['transaction', id],
    queryFn: () => getTransaction(id),
  });
  const demoStatus = useQuery({
    queryKey: ['demo-status'],
    queryFn: () => apiRequest<{ enabled: boolean }>('/demo/status'),
  });
  const run = useMutation({
    mutationFn: () => runSalaryAllocation(id),
    onSuccess: async () => {
      await Promise.all([
        cache.invalidateQueries({ queryKey: ['transaction', id] }),
        cache.invalidateQueries({ queryKey: ['transactions'] }),
      ]);
    },
  });
  const reconcile = useMutation({
    mutationFn: () => reconcileTransfer(id),
    onSuccess: async () => {
      await Promise.all([
        cache.invalidateQueries({ queryKey: ['transaction', id] }),
        cache.invalidateQueries({ queryKey: ['transactions'] }),
      ]);
    },
  });
  const simulate = useMutation({
    mutationFn: (status: 'success' | 'failed') => simulateTransferOutcome(id, status),
    onSuccess: async () =>
      Promise.all([
        cache.invalidateQueries({ queryKey: ['transaction', id] }),
        cache.invalidateQueries({ queryKey: ['transactions'] }),
        cache.invalidateQueries({ queryKey: ['wallets'] }),
      ]),
  });
  return { transaction, run, reconcile, simulate, demoStatus };
}
