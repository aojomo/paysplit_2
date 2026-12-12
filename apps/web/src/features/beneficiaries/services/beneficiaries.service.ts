import { apiRequest } from '@/lib/api/client';
import type { BeneficiaryFormValues } from '../schemas/beneficiary.schema';
import type { Beneficiary } from '@/features/wallets/types';

export function listBeneficiaries() {
  return apiRequest<Beneficiary[]>('/beneficiaries');
}

export function createBeneficiary(values: BeneficiaryFormValues) {
  return apiRequest('/beneficiaries', {
    method: 'POST',
    body: JSON.stringify({ ...values, currency: 'NGN' }),
  });
}

export function archiveBeneficiary(id: string) {
  return apiRequest<{ id: string; archived: boolean }>(`/beneficiaries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
