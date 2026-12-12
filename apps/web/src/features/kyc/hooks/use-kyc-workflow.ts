'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getKycProfileBasics,
  getKycStatus,
  refreshKycSubmission,
  saveKycProfileBasics,
  startKycSubmission,
} from '../services/kyc.service';

// Provider callbacks are only prompts to refresh. Approval always comes from the API status.
export function useKycWorkflow() {
  const cache = useQueryClient();
  const status = useQuery({
    queryKey: ['kyc-status'],
    queryFn: getKycStatus,
    refetchInterval: (query) =>
      ['IN_PROGRESS', 'PENDING', 'REVIEW', 'REQUIRES_REVIEW'].includes(
        query.state.data?.status ?? '',
      )
        ? 5000
        : false,
  });
  const profile = useQuery({
    queryKey: ['kyc-profile-basics'],
    queryFn: getKycProfileBasics,
  });
  const saveProfile = useMutation({
    mutationFn: saveKycProfileBasics,
    onSuccess: (result) => cache.setQueryData(['kyc-profile-basics'], result),
  });
  const start = useMutation({
    mutationFn: startKycSubmission,
    onSuccess: () => cache.invalidateQueries({ queryKey: ['kyc-status'] }),
  });
  const refresh = useMutation({
    mutationFn: refreshKycSubmission,
    onSuccess: () => cache.invalidateQueries({ queryKey: ['kyc-status'] }),
    onError: () => cache.invalidateQueries({ queryKey: ['kyc-status'] }),
  });
  return { status, profile, saveProfile, start, refresh };
}
