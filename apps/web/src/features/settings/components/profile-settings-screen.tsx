'use client';

import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { WorkspaceHeader } from '@/features/shared/components/workspace-header';
import { listBeneficiaries } from '@/features/beneficiaries/services/beneficiaries.service';
import { listWallets } from '@/features/wallets/services/wallets.service';
import { apiRequest } from '@/lib/api/client';
import { formatMinorUnits } from '@/lib/format-money';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';

import {
  getNotificationPreferences,
  getSettingsProfile,
  updateNotificationPreferences,
  updateSettingsProfile,
  type NotificationPreferences,
  type SettingsProfile,
} from '../services/settings.service';

type CollectionAccount = {
  status: string;
  accountName: string | null;
  accountNumber: string | null;
  accountNumberMasked: string | null;
  bankName: string | null;
  currency: string;
};

type EditableProfile = Pick<SettingsProfile, 'firstName' | 'lastName' | 'phone'>;

const inputClass =
  'min-h-10 w-full rounded-md border border-[#dfe5e9] bg-white px-3 text-sm outline-none focus:border-[#28a8f2] focus:ring-2 focus:ring-[#28a8f2]/20';

export function ProfileSettingsScreen() {
  const cache = useQueryClient();
  const [formState, setFormState] = useState<EditableProfile | null>(null);
  const [message, setMessage] = useState('');
  const [revealed, setRevealed] = useState(false);

  const profile = useQuery({ queryKey: ['settings-profile'], queryFn: getSettingsProfile });
  const preferences = useQuery({
    queryKey: ['notification-preferences'],
    queryFn: getNotificationPreferences,
  });
  const wallets = useQuery({ queryKey: ['wallets'], queryFn: listWallets });
  const beneficiaries = useQuery({ queryKey: ['beneficiaries'], queryFn: listBeneficiaries });
  const collection = useQuery({
    queryKey: ['collection-account'],
    queryFn: () => apiRequest<CollectionAccount | null>('/collection-account'),
  });

  const saveProfile = useMutation({
    mutationFn: updateSettingsProfile,
    onSuccess: async () => {
      await Promise.all([
        cache.invalidateQueries({ queryKey: ['settings-profile'] }),
        cache.invalidateQueries({ queryKey: ['me'] }),
      ]);
      setFormState(null);
      setMessage('Profile details saved.');
    },
    onError: (error) => {
      setMessage(error instanceof Error ? error.message : 'Profile could not be saved.');
    },
  });

  const savePreferences = useMutation({
    mutationFn: updateNotificationPreferences,
    onSuccess: (data) => {
      cache.setQueryData(['notification-preferences'], data);
      setMessage('Notification preferences saved.');
    },
    onError: (error) => {
      setMessage(error instanceof Error ? error.message : 'Preferences could not be saved.');
    },
  });

  const details = formState ?? {
    firstName: profile.data?.firstName ?? '',
    lastName: profile.data?.lastName ?? '',
    phone: profile.data?.phone ?? '',
  };

  const updateDetail = (key: keyof EditableProfile, value: string) => {
    setFormState((current) => ({ ...(current ?? details), [key]: value }));
  };

  const submitProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveProfile.mutate({
      firstName: details.firstName ?? '',
      lastName: details.lastName ?? '',
      phone: (details.phone ?? '').replace(/[\s()-]/g, ''),
    });
  };

  const updatePreference = (key: keyof NotificationPreferences, value: boolean) => {
    if (preferences.data) savePreferences.mutate({ ...preferences.data, [key]: value });
  };

  const sendPasswordReset = async () => {
    const email = profile.data?.email;
    if (!email) return;

    try {
      const { error } = await getSupabaseBrowserClient().auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/recover`,
      });
      setMessage(error ? error.message : 'Password reset link sent. Check your email.');
    } catch {
      setMessage('Could not send the password reset link. Please try again.');
    }
  };

  const account = collection.data;

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#18212b]">
      <WorkspaceHeader active="settings" />
      <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-7 lg:px-9">
        <div className="mb-5">
          <p className="mb-1 text-xs text-[#85909b]">Dashboard / Profile &amp; Settings</p>
          <h1 className="m-0 font-arimo text-2xl font-normal sm:text-3xl">Profile &amp; Settings</h1>
          <p className="mb-0 mt-1 text-sm text-[#73808c]">
            Manage your personal details and account preferences.
          </p>
        </div>

        {message && (
          <p role="status" className="mb-4 rounded-lg bg-[#eaf6fe] p-3 text-sm text-[#246a94]">
            {message}
          </p>
        )}

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.5fr)]">
          <div className="grid gap-4">
            <Card>
              <ProfileSummary profile={profile.data} loading={profile.isLoading} />
            </Card>
            <Card>
              <h2 className="m-0 text-sm font-semibold">Primary Salary Source</h2>
              <CollectionAccountCard
                account={account}
                error={collection.error?.message}
                loading={collection.isLoading}
                revealed={revealed}
                onToggleReveal={() => setRevealed((current) => !current)}
              />
            </Card>
            <Card>
              <h2 className="m-0 text-sm font-semibold">Wallets</h2>
              {wallets.isLoading ? (
                <LoadingText>Loading Wallets…</LoadingText>
              ) : wallets.error ? (
                <ErrorText>{wallets.error.message}</ErrorText>
              ) : wallets.data?.length ? (
                <ul className="mb-0 mt-3 grid gap-3 p-0">
                  {wallets.data.map((wallet) => (
                    <li key={wallet.id} className="flex justify-between gap-3 text-sm">
                      <span>{wallet.name}</span>
                      <span className="font-medium">
                        {formatMinorUnits(wallet.balanceMinor, wallet.currency)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyText>No Wallets yet.</EmptyText>
              )}
            </Card>
            <Card>
              <h2 className="m-0 text-sm font-semibold">Beneficiaries</h2>
              {beneficiaries.isLoading ? (
                <LoadingText>Loading Beneficiaries…</LoadingText>
              ) : beneficiaries.error ? (
                <ErrorText>{beneficiaries.error.message}</ErrorText>
              ) : beneficiaries.data?.length ? (
                <ul className="mb-0 mt-3 grid gap-3 p-0">
                  {beneficiaries.data.map((beneficiary) => (
                    <li key={beneficiary.id} className="flex justify-between gap-3 text-sm">
                      <span>
                        {beneficiary.name}
                        <small className="block text-xs text-[#7b8792]">
                          {beneficiary.bankName ?? beneficiary.category} ····{' '}
                          {beneficiary.accountNumberLast4 ?? '—'}
                        </small>
                      </span>
                      <span className="text-xs text-[#7b8792]">{beneficiary.currency}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyText>No Beneficiaries yet.</EmptyText>
              )}
            </Card>
          </div>

          <div className="grid gap-4">
            <Card>
              <h2 className="m-0 text-base font-semibold">Personal details</h2>
              {profile.isLoading ? (
                <LoadingText>Loading profile…</LoadingText>
              ) : profile.error ? (
                <ErrorText>{profile.error.message}</ErrorText>
              ) : (
                <form className="mt-4 grid gap-4" onSubmit={submitProfile}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <ProfileField
                      label="First name"
                      value={details.firstName ?? ''}
                      onChange={(value) => updateDetail('firstName', value)}
                      required
                    />
                    <ProfileField
                      label="Last name"
                      value={details.lastName ?? ''}
                      onChange={(value) => updateDetail('lastName', value)}
                      required
                    />
                  </div>
                  <label className="grid gap-1.5 text-xs text-[#52606c]">
                    Email address
                    <input
                      className={`${inputClass} bg-[#f5f7f9]`}
                      value={profile.data?.email ?? ''}
                      readOnly
                    />
                  </label>
                  <label className="grid gap-1.5 text-xs text-[#52606c]">
                    Country
                    <input
                      className={`${inputClass} bg-[#f5f7f9]`}
                      value={profile.data?.country ?? 'NG'}
                      readOnly
                    />
                  </label>
                  <ProfileField
                    label="Mobile phone"
                    value={details.phone ?? ''}
                    onChange={(value) => updateDetail('phone', value)}
                    placeholder="+234 803 456 7890"
                    required
                    type="tel"
                  />
                  <div>
                    <Button disabled={saveProfile.isPending} className="bg-[#28a8f2] hover:bg-[#168fd7]">
                      {saveProfile.isPending ? 'Saving…' : 'Save changes'}
                    </Button>
                  </div>
                </form>
              )}
            </Card>

            <Card>
              <h2 className="m-0 text-base font-semibold">Preferences</h2>
              <p className="mb-2 mt-1 text-xs text-[#7b8792]">
                Choose which in-app updates PaySplit records for your account.
              </p>
              {preferences.isLoading ? (
                <LoadingText>Loading preferences…</LoadingText>
              ) : preferences.error ? (
                <ErrorText>{preferences.error.message}</ErrorText>
              ) : (
                <div className="divide-y divide-[#edf0f2]">
                  <PreferenceToggle
                    label="Salary received"
                    checked={preferences.data?.salaryNotifications ?? true}
                    disabled={savePreferences.isPending}
                    onChange={(checked) => updatePreference('salaryNotifications', checked)}
                  />
                  <PreferenceToggle
                    label="Transfer status updates"
                    checked={preferences.data?.transferNotifications ?? true}
                    disabled={savePreferences.isPending}
                    onChange={(checked) => updatePreference('transferNotifications', checked)}
                  />
                </div>
              )}
            </Card>

            <Card>
              <h2 className="m-0 text-base font-semibold">Security</h2>
              <p className="mb-3 mt-1 text-sm text-[#7b8792]">
                Reset your password through Supabase Auth.
              </p>
              <Button
                variant="secondary"
                disabled={!profile.data?.email}
                onClick={() => void sendPasswordReset()}
              >
                Send password reset link
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

function ProfileSummary({
  profile,
  loading,
}: {
  profile: SettingsProfile | undefined;
  loading: boolean;
}) {
  const initials = `${profile?.firstName?.[0] ?? ''}${profile?.lastName?.[0] ?? ''}` || 'P';
  const name = `${profile?.firstName ?? ''} ${profile?.lastName ?? ''}`.trim();

  return (
    <>
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[#eaf6fe] font-semibold text-[#208dca]">
          {loading ? '…' : initials}
        </div>
        <div>
          <p className="m-0 font-semibold">{loading ? 'Loading profile…' : name || 'PaySplit user'}</p>
          <p className="mb-0 mt-1 text-xs text-[#7b8792]">{profile?.email ?? ''}</p>
        </div>
      </div>
      <p className="mb-0 mt-4 text-xs text-[#85909b]">Profile photo changes are not available yet.</p>
    </>
  );
}

function CollectionAccountCard({
  account,
  error,
  loading,
  revealed,
  onToggleReveal,
}: {
  account: CollectionAccount | null | undefined;
  error?: string;
  loading: boolean;
  revealed: boolean;
  onToggleReveal: () => void;
}) {
  if (loading) return <LoadingText>Loading salary account…</LoadingText>;
  if (error) return <ErrorText>{error}</ErrorText>;
  if (!account) return <EmptyText>No salary account has been provisioned.</EmptyText>;

  return (
    <div className="mt-3 rounded-lg bg-[#f6f9fb] p-3">
      <p className="m-0 text-sm font-medium">{account.bankName ?? 'Salary account'}</p>
      <p className="mb-0 mt-1 text-xs text-[#75818c]">
        {account.accountName ?? 'Account holder'} · {account.currency} · {account.status}
      </p>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-sm">
          {revealed ? account.accountNumber ?? account.accountNumberMasked : account.accountNumberMasked}
        </span>
        {account.accountNumber && (
          <button className="text-xs text-[#218ac2]" onClick={onToggleReveal}>
            {revealed ? 'Hide' : 'Reveal'}
          </button>
        )}
      </div>
    </div>
  );
}

function ProfileField({
  label,
  value,
  onChange,
  required = false,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="grid gap-1.5 text-xs text-[#52606c]">
      {label}
      <input
        className={inputClass}
        type={type}
        required={required}
        maxLength={type === 'text' ? 80 : undefined}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function PreferenceToggle({
  label,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3 text-sm">
      <span>{label}</span>
      <input
        aria-label={label}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 accent-[#28a8f2]"
      />
    </label>
  );
}

function LoadingText({ children }: { children: string }) {
  return (
    <p role="status" className="mt-3 text-sm text-[#78848f]">
      {children}
    </p>
  );
}

function ErrorText({ children }: { children: string }) {
  return (
    <p role="alert" className="mt-3 text-sm text-rose-700">
      {children}
    </p>
  );
}

function EmptyText({ children }: { children: string }) {
  return <p className="mb-0 mt-3 text-sm text-[#78848f]">{children}</p>;
}
