import { apiRequest } from '@/lib/api/client';
import type { WalletFormValues } from '../schemas/wallet.schema';
import type { Wallet, WalletActivityPage } from '../types';

// Convert decimal text using integer arithmetic so money never passes through a float.
function toMinor(value: string) {
  const [whole, fraction = ''] = value.split('.');
  return (BigInt(whole || '0') * BigInt(100) + BigInt((fraction + '00').slice(0, 2))).toString();
}

export function listWallets() {
  return apiRequest<Wallet[]>('/wallets');
}

export function getWallet(id: string) {
  return apiRequest<Wallet>(`/wallets/${encodeURIComponent(id)}`);
}

export function getWalletActivity(id: string, page: number) {
  const params = new URLSearchParams({ page: String(page), limit: '25' });
  return apiRequest<WalletActivityPage>(
    `/wallets/${encodeURIComponent(id)}/activity?${params.toString()}`,
  );
}

export async function createWallet(values: WalletFormValues) {
  const targetMinor = values.target ? toMinor(values.target) : undefined;
  if (targetMinor === '0') throw new Error('Target must be greater than zero.');

  return apiRequest<Wallet>('/wallets', {
    method: 'POST',
    body: JSON.stringify({
      name: values.name,
      category: values.category,
      description: values.description || undefined,
      targetMinor,
      currency: 'NGN',
    }),
  });
}
