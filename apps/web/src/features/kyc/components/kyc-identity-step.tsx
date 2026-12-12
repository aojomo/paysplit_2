'use client';

import { Button } from '@/components/ui/button';

export type IdentityType = 'NIN' | 'BVN' | 'PASSPORT' | 'DRIVERS_LICENSE';
export type IdentityRegion = 'NG' | 'INTERNATIONAL';

const identityOptions: Record<IdentityRegion, Array<{ value: IdentityType; label: string }>> = {
  NG: [
    { value: 'NIN', label: 'National ID (NIN)' },
    { value: 'BVN', label: 'Bank Verification Number (BVN)' },
  ],
  INTERNATIONAL: [
    { value: 'PASSPORT', label: 'Passport' },
    { value: 'DRIVERS_LICENSE', label: 'Driver’s License' },
  ],
};

export function KycIdentityStep({
  region,
  identityType,
  providerConfigured,
  activeAttempt,
  pending,
  error,
  onRegionChange,
  onIdentityTypeChange,
  onContinue,
}: {
  region: IdentityRegion;
  identityType: IdentityType;
  providerConfigured: boolean;
  activeAttempt: boolean;
  pending: boolean;
  error?: string;
  onRegionChange: (region: IdentityRegion) => void;
  onIdentityTypeChange: (identityType: IdentityType) => void;
  onContinue: () => void;
}) {
  const options = identityOptions[region];

  return (
    <div className="flex min-h-[340px] flex-col">
      <div>
        <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#161b20]">
          Select Verification Region
        </h2>
        <p className="mt-1 text-[14px] leading-5 text-[#667382]">
          Provide government identification credentials corresponding to your country.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <RegionCard
          checked={region === 'NG'}
          description="BVN or NIN"
          label="Nigerian Identity"
          onClick={() => {
            onRegionChange('NG');
            onIdentityTypeChange(identityType === 'BVN' ? 'BVN' : 'NIN');
          }}
        />
        <RegionCard
          checked={region === 'INTERNATIONAL'}
          description="Passport or Driver’s License"
          label="International ID"
          onClick={() => {
            onRegionChange('INTERNATIONAL');
            onIdentityTypeChange(
              identityType === 'DRIVERS_LICENSE' ? 'DRIVERS_LICENSE' : 'PASSPORT',
            );
          }}
        />
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-[14px] font-medium text-[#394656]">
          Select Identity Verification Method <span className="text-danger">*</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {options.map((option) => (
            <button
              aria-pressed={identityType === option.value}
              className={`min-h-[36px] rounded-[7px] border px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-blue ${
                identityType === option.value
                  ? 'border-[#1e2832] bg-[#f6f8fa] font-medium text-[#18212a]'
                  : 'border-[#e1e6eb] bg-white text-[#667382] hover:bg-[#f6f8fa]'
              }`}
              key={option.value}
              onClick={() => onIdentityTypeChange(option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 flex min-h-[74px] items-center justify-center rounded-[9px] border border-dashed border-[#dfe5eb] bg-[#fcfdfe] px-4 text-center">
        <p className="max-w-[390px] text-[13px] leading-5 text-[#667382]">
          Your ID details and document capture are handled by Dojah’s secure hosted verification.
          PaySplit does not store identity numbers or document images.
        </p>
      </div>

      {error && (
        <p className="mt-4 text-[14px] text-danger" role="alert">
          {error}
        </p>
      )}
      {!providerConfigured && (
        <p className="mt-3 text-[13px] leading-5 text-[#8b4c00]" role="status">
          Dojah sandbox is not configured. Your profile is saved, but identity verification cannot
          be submitted yet.
        </p>
      )}
      <Button
        className="mt-auto min-h-[48px] w-full rounded-[8px] bg-[#31a8f3] text-[14px] font-medium text-white hover:bg-[#168fd4]"
        disabled={!providerConfigured || pending}
        onClick={onContinue}
        type="button"
      >
        {pending
          ? 'Preparing secure verification…'
          : providerConfigured
            ? activeAttempt
              ? 'Continue verification'
              : 'Submit for verification'
            : 'Verification unavailable'}
      </Button>
    </div>
  );
}

function RegionCard({
  checked,
  description,
  label,
  onClick,
}: {
  checked: boolean;
  description: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-pressed={checked}
      className={`flex min-h-[62px] items-center justify-between gap-3 rounded-[9px] border px-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-blue ${
        checked ? 'border-[#1e2832] bg-white' : 'border-[#e1e6eb] bg-white hover:bg-[#f7f9fb]'
      }`}
      onClick={onClick}
      type="button"
    >
      <span className="grid gap-1">
        <span className="text-[13px] font-semibold text-[#26313b]">{label}</span>
        <span className="text-[12px] text-[#778391]">{description}</span>
      </span>
      <span
        aria-hidden="true"
        className={`grid size-4 shrink-0 place-items-center rounded-full border ${
          checked ? 'border-[#111418]' : 'border-[#d3d9df]'
        }`}
      >
        {checked && <span className="size-2 rounded-full bg-[#111418]" />}
      </span>
    </button>
  );
}
