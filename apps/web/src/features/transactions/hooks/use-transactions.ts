'use client';

import { useQuery } from '@tanstack/react-query';
import { listTransactions } from '../services/transactions.service';

export function useTransactions(page: number, type: string, status: string, search: string) {
  const params = new URLSearchParams({ page: String(page), limit: '25' });
  if (type) params.set('type', type);
  if (status) params.set('status', status);
  if (search) params.set('search', search);
  return useQuery({
    queryKey: ['transactions', page, type, status, search],
    queryFn: () => listTransactions(params),
  });
}
