import { apiRequest } from '@/lib/api/client';
import type { SplitRuleFormValues } from '../schemas/split-rule.schema';
import { toBasisPoints, toMinorUnits } from '../utils/amount-conversion';

export type SplitDestination = { id: string; name: string };

export type SplitRule = {
  id: string;
  name: string;
  method: 'FIXED' | 'PERCENTAGE';
  fixedMinor: string | null;
  percentageBps: number | null;
  priority: number;
  isActive: boolean;
  wallet: SplitDestination | null;
  beneficiary: SplitDestination | null;
};

export function getSplitRules() {
  return apiRequest<SplitRule[]>('/split-rules');
}

export function getWalletDestinations() {
  return apiRequest<SplitDestination[]>('/wallets');
}

export function getBeneficiaryDestinations() {
  return apiRequest<SplitDestination[]>('/beneficiaries');
}

export function createSplitRule(values: SplitRuleFormValues) {
  return apiRequest<SplitRule>('/split-rules', {
    method: 'POST',
    body: JSON.stringify(toSplitRulePayload(values)),
  });
}

export function updateSplitRule(id: string, values: SplitRuleFormValues) {
  return apiRequest<SplitRule>(`/split-rules/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify(toSplitRulePayload(values)),
  });
}

function toSplitRulePayload(values: SplitRuleFormValues) {
  return {
    name: values.name,
    destinationType: values.destinationType,
    destinationId: values.destinationId,
    method: values.method,
    priority: Number(values.priority),
    ...(values.method === 'FIXED'
      ? { fixedMinor: toMinorUnits(values.amount ?? '') }
      : { percentageBps: toBasisPoints(values.amount ?? '') }),
  };
}

export function pauseSplitRule(id: string) {
  return apiRequest<{ id: string; isActive: false }>(`/split-rules/${encodeURIComponent(id)}/pause`, {
    method: 'PATCH',
  });
}

export function resumeSplitRule(id: string) {
  return apiRequest<{ id: string; isActive: true }>(
    `/split-rules/${encodeURIComponent(id)}/resume`,
    { method: 'PATCH' },
  );
}

export function deleteSplitRule(id: string) {
  return apiRequest<{ id: string; deleted: true }>(`/split-rules/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
