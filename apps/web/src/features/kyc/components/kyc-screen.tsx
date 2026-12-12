'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bell, Search } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { KycApprovedModal } from './kyc-approved-modal';
import { KycBiometricsStep } from './kyc-biometrics-step';
import { KycIdentityStep, type IdentityRegion, type IdentityType } from './kyc-identity-step';
import { KycProfileBasicsStep } from './kyc-profile-basics-step';
import { KycProgressRail } from './kyc-progress-rail';
import { useKycWorkflow } from '../hooks/use-kyc-workflow';
import type { KycSubmission } from '../types';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';

const activeStatuses = ['IN_PROGRESS', 'PENDING', 'REVIEW', 'REQUIRES_REVIEW'];
const navigation = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Transactions', href: '/transactions' },
  { label: 'My Wallet', href: '/wallets' },
  { label: 'Split Rules', href: '/split-rules' },
];

/** Guides the signed-in user through profile setup and the provider-owned KYC flow. */
export function KycScreen() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const { status, profile, saveProfile, start, refresh } = useKycWorkflow();
  const [step, setStep] = useState(0);
  const [region, setRegion] = useState<IdentityRegion>('NG');
  const [identityType, setIdentityType] = useState<IdentityType>('NIN');
  const [submission, setSubmission] = useState<KycSubmission | null>(null);
  const [message, setMessage] = useState('');

  const currentStatus = status.data?.status ?? 'NOT_STARTED';
  const approved = currentStatus === 'APPROVED';
  const activeAttempt = activeStatuses.includes(currentStatus);
  const providerConfigured = status.data?.providerConfigured ?? false;

  const continueToIdentity = (input: { country: 'NG'; phone: string }) => {
    saveProfile.mutate(input, {
      onSuccess: () => setStep(1),
    });
  };

  const beginVerification = () => {
    setMessage('');
    start.mutate(identityType, {
      onSuccess: (result) => {
        setSubmission(result);
        setStep(2);
      },
    });
  };

  const showPrevious = () => {
    if (step === 0) {
      router.push('/dashboard');
      return;
    }
    setStep((current) => Math.max(0, current - 1));
  };

  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <main className="min-h-screen bg-[#f8fafc] text-[#171c21]">
      <header className="border-b border-[#e6eaee] bg-white">
        <div className="mx-auto flex min-h-[58px] w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-7">
          <BrandLogoLink href="/dashboard" />
          <nav aria-label="Dashboard navigation" className="hidden items-center gap-5 sm:flex">
            {navigation.map((item) => (
              <Link
                className={`border-b-2 px-1 py-5 text-[12px] text-[#343e48] ${
                  item.label === 'Dashboard'
                    ? 'border-[#31a8f3] font-semibold text-[#171c21]'
                    : 'border-transparent hover:text-[#168fd4]'
                }`}
                href={item.href}
                key={item.label}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 text-[12px] text-[#4c5966]">
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-full border border-[#e6eaee]"
            >
              <Bell className="size-4" />
            </span>
            <span
              aria-hidden="true"
              className="grid size-8 place-items-center rounded-full border border-[#e6eaee]"
            >
              <Search className="size-4" />
            </span>
            <span className="grid size-8 place-items-center rounded-full bg-[#f1f4f6] font-semibold text-[#26313b]">
              P
            </span>
            <span className="hidden sm:inline">Account</span>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1440px] px-4 pb-8 pt-5 sm:px-7">
        <div className="mb-4">
          <h1 className="text-[22px] font-medium tracking-[-0.02em] sm:text-[24px]">
            Complete KYC
          </h1>
          <p className="mt-1 text-[12px] text-[#667382]">
            <Link className="text-[#168fd4] hover:underline" href="/dashboard">
              Dashboard
            </Link>{' '}
            <span aria-hidden="true">/</span> Onboarding
          </p>
        </div>

        {status.isError && (
          <p
            className="mb-4 rounded-lg bg-[#fff1f0] px-4 py-3 text-[14px] text-danger"
            role="alert"
          >
            {status.error.message}
          </p>
        )}
        {profile.isError && (
          <p
            className="mb-4 rounded-lg bg-[#fff1f0] px-4 py-3 text-[14px] text-danger"
            role="alert"
          >
            Profile basics could not be loaded. Retry the page after checking your connection.
          </p>
        )}

        <div className="grid min-h-[590px] grid-cols-1 gap-3 rounded-[18px] border border-[#e3e8ed] bg-white p-3 shadow-[0_6px_28px_#1c29350a] lg:grid-cols-[minmax(220px,0.38fr)_minmax(0,1fr)]">
          <KycProgressRail activeStep={step} approved={approved} />

          <section className="flex min-w-0 flex-col rounded-[14px] border border-[#e5e9ed] p-4 sm:p-6 lg:p-8">
            <div className="mb-5 flex items-center justify-between gap-4 text-[13px]">
              <button
                className="rounded-sm text-[#667382] hover:text-[#171c21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-blue"
                onClick={showPrevious}
                type="button"
              >
                ‹ <span className="hidden sm:inline">Previous</span>
                <span className="sm:hidden">Back</span>
              </button>
              <button
                className="rounded-sm text-[#168fd4] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-blue"
                onClick={() => router.push('/dashboard')}
                type="button"
              >
                Skip step ›
              </button>
            </div>

            {status.isLoading || profile.isLoading ? (
              <div
                className="grid min-h-[340px] place-items-center text-[14px] text-[#667382]"
                role="status"
              >
                Loading your verification details…
              </div>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  animate={{ opacity: 1, x: 0 }}
                  className="flex min-h-[340px] flex-1 flex-col"
                  exit={{ opacity: 0, x: reducedMotion ? 0 : -8 }}
                  initial={{ opacity: 0, x: reducedMotion ? 0 : 8 }}
                  key={step}
                  transition={transition}
                >
                  {step === 0 && (
                    <KycProfileBasicsStep
                      error={saveProfile.error?.message}
                      onContinue={continueToIdentity}
                      phone={profile.data?.phone}
                      saving={saveProfile.isPending}
                    />
                  )}
                  {step === 1 && (
                    <KycIdentityStep
                      error={start.error?.message}
                      identityType={identityType}
                      activeAttempt={activeAttempt}
                      onContinue={beginVerification}
                      onIdentityTypeChange={setIdentityType}
                      onRegionChange={setRegion}
                      pending={start.isPending}
                      providerConfigured={providerConfigured}
                      region={region}
                    />
                  )}
                  {step === 2 && (
                    <KycBiometricsStep
                      error={refresh.error?.message ?? start.error?.message}
                      message={message}
                      onMessage={setMessage}
                      onProviderSuccess={() => {
                        if (!submission) return;
                        refresh.mutate(submission.id, {
                          onSuccess: (result) => {
                            setMessage(
                              result.status === 'APPROVED'
                                ? 'The verification provider confirmed your identity.'
                                : `The provider returned ${result.status.replaceAll('_', ' ').toLowerCase()}. Your verification is not approved yet.`,
                            );
                            void status.refetch();
                          },
                        });
                      }}
                      submission={submission}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </section>
        </div>
      </div>

      {approved && <KycApprovedModal identityType={status.data?.identityType} />}
    </main>
  );
}
