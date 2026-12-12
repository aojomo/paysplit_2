'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  archiveBeneficiary,
  createBeneficiary,
  listBeneficiaries,
} from '@/features/beneficiaries/services/beneficiaries.service';
import type { BeneficiaryFormValues } from '@/features/beneficiaries/schemas/beneficiary.schema';
import {
  createWallet,
  getWallet,
  getWalletActivity,
  listWallets,
} from '../services/wallets.service';
import type { WalletFormValues } from '../schemas/wallet.schema';

export function useWallets() {
  const cache = useQueryClient();
  const wallets = useQuery({ queryKey: ['wallets'], queryFn: listWallets });
  const beneficiaries = useQuery({ queryKey: ['beneficiaries'], queryFn: listBeneficiaries });

  const refreshDestinations = async () => {
    await Promise.all([
      cache.invalidateQueries({ queryKey: ['wallets'] }),
      cache.invalidateQueries({ queryKey: ['beneficiaries'] }),
    ]);
  };

  const addWallet = useMutation({
    mutationFn: (values: WalletFormValues) => createWallet(values),
    onSuccess: refreshDestinations,
  });
  const addBeneficiary = useMutation({
    mutationFn: (values: BeneficiaryFormValues) => createBeneficiary(values),
    onSuccess: refreshDestinations,
  });
  const removeBeneficiary = useMutation({
    mutationFn: (id: string) => archiveBeneficiary(id),
    onSuccess: refreshDestinations,
  });

  return { wallets, beneficiaries, addWallet, addBeneficiary, removeBeneficiary };
}

export function useWalletDetail(id: string, page: number) {
  const wallet = useQuery({
    queryKey: ['wallet', id],
    queryFn: () => getWallet(id),
    enabled: Boolean(id),
  });
  const activity = useQuery({
    queryKey: ['wallet-activity', id, page],
    queryFn: () => getWalletActivity(id, page),
    enabled: Boolean(id),
  });
  return { wallet, activity };
}
