import { apiRequest } from '@/lib/api/client';
import type { KycStatus, KycSubmission } from '../types';

export function getKycStatus() {
  return apiRequest<KycStatus>('/kyc/status');
}
export type KycProfileBasics = { country: 'NG'; phone: string | null };

export function getKycProfileBasics() {
  return apiRequest<KycProfileBasics>('/kyc/profile');
}

export function saveKycProfileBasics(input: { country: 'NG'; phone: string }) {
  return apiRequest<KycProfileBasics>('/kyc/profile', {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export function startKycSubmission(identityType: string) {
  return apiRequest<KycSubmission>('/kyc/submissions', {
    method: 'POST',
    body: JSON.stringify({ consent: true, identityType }),
  });
}
export function refreshKycSubmission(id: string) {
  return apiRequest<KycStatus>(`/kyc/submissions/${encodeURIComponent(id)}/refresh`, {
    method: 'POST',
  });
}
