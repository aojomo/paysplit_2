import { apiRequest } from '@/lib/api/client';
import type { Transaction, TransactionPageData } from '../types';

export function listTransactions(params: URLSearchParams) {
  return apiRequest<TransactionPageData>(`/transactions?${params.toString()}`);
}
export function getTransaction(id: string) {
  return apiRequest<Transaction>(`/transactions/${encodeURIComponent(id)}`);
}
export function runSalaryAllocation(id: string) {
  return apiRequest(`/transactions/${encodeURIComponent(id)}/run-now`, { method: 'POST' });
}
export function reconcileTransfer(id: string) {
  return apiRequest(`/transactions/${encodeURIComponent(id)}/reconcile`, { method: 'POST' });
}
export function simulateTransferOutcome(id: string, status: 'success' | 'failed') {
  return apiRequest(`/demo/transfers/${encodeURIComponent(id)}/outcome`, {
    method: 'POST',
    body: JSON.stringify({ status }),
  });
}
