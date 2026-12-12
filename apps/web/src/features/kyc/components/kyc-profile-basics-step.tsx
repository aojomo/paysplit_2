'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  profileBasicsSchema,
  toE164NigerianPhone,
  toLocalNigerianPhone,
  type ProfileBasicsValues,
} from '../schemas/profile-basics.schema';

export function KycProfileBasicsStep({
  phone,
  saving,
  error,
  onContinue,
}: {
  phone: string | null | undefined;
  saving: boolean;
  error?: string;
  onContinue: (input: { country: 'NG'; phone: string }) => void;
}) {
  const form = useForm<ProfileBasicsValues>({
    resolver: zodResolver(profileBasicsSchema),
    defaultValues: { country: 'NG', phone: toLocalNigerianPhone(phone) },
  });
  const { reset } = form;

  useEffect(() => {
    if (phone) reset({ country: 'NG', phone: toLocalNigerianPhone(phone) });
  }, [phone, reset]);

  const submit = form.handleSubmit((values) =>
    onContinue({ country: values.country, phone: toE164NigerianPhone(values.phone) }),
  );

  return (
    <form className="flex min-h-[340px] flex-col" noValidate onSubmit={submit}>
      <div>
        <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#161b20]">
          Profile Basics
        </h2>
        <p className="mt-1 text-[14px] leading-5 text-[#667382]">
          Select your operating region and default currency for salary processing.
        </p>
      </div>

      <div className="mt-7 grid gap-5">
        <div className="grid gap-2">
          <Label className="text-[14px] text-[#394656]" htmlFor="kyc-country">
            Country
          </Label>
          <select
            className="min-h-[46px] w-full rounded-[8px] border border-[#dfe5eb] bg-white px-3 text-[15px] text-[#26313b] outline-none focus:border-landing-blue focus:ring-2 focus:ring-[#28a8f233]"
            id="kyc-country"
            {...form.register('country')}
          >
            <option value="NG">Nigeria</option>
          </select>
          {form.formState.errors.country && (
            <p className="text-[13px] text-danger" role="alert">
              {form.formState.errors.country.message}
            </p>
          )}
        </div>

        <div className="grid gap-2">
          <Label className="text-[14px] text-[#394656]" htmlFor="kyc-phone">
            Mobile Phone Number
          </Label>
          <div className="flex min-h-[46px] overflow-hidden rounded-[8px] border border-[#dfe5eb] focus-within:border-landing-blue focus-within:ring-2 focus-within:ring-[#28a8f233]">
            <span className="flex shrink-0 items-center border-r border-[#e6eaee] bg-[#fafbfc] px-3 text-[14px] text-[#526171]">
              +234
            </span>
            <Input
              autoComplete="tel-national"
              className="min-h-[44px] rounded-none border-0 px-3 text-[15px] shadow-none focus-visible:ring-0"
              id="kyc-phone"
              inputMode="tel"
              maxLength={11}
              placeholder="803 456 7890"
              {...form.register('phone')}
            />
          </div>
          {form.formState.errors.phone && (
            <p className="text-[13px] text-danger" role="alert">
              {form.formState.errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {error && (
        <p className="mt-4 text-[14px] text-danger" role="alert">
          {error}
        </p>
      )}
      <Button
        className="mt-auto min-h-[48px] w-full rounded-[8px] bg-[#31a8f3] text-[14px] font-medium text-white hover:bg-[#168fd4]"
        disabled={saving}
        type="submit"
      >
        {saving ? 'Saving…' : 'Continue'}
      </Button>
    </form>
  );
}
