'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FieldGroup } from '@/components/ui/field-group';
import { Card } from '@/components/ui/card';
import { createBeneficiary } from '../services/beneficiaries.service';
import { beneficiarySchema, type BeneficiaryFormValues } from '../schemas/beneficiary.schema';

const fields = [
  ['name', 'Recipient name'],
  ['category', 'Category'],
  ['bankName', 'Bank name'],
  ['bankCode', 'Bank code'],
  ['accountName', 'Account name'],
  ['accountNumber', 'Account number'],
  ['narration', 'Narration (optional)'],
] as const;

/** Keeps the account number masked while collecting data for the authenticated API. */
export function BeneficiaryForm() {
  const router = useRouter();
  const form = useForm<BeneficiaryFormValues>({
    resolver: zodResolver(beneficiarySchema),
    defaultValues: {
      name: '',
      category: 'Personal',
      bankName: '',
      bankCode: '',
      accountName: '',
      accountNumber: '',
      narration: '',
    },
  });
  const submit = form.handleSubmit(async (values) => {
    try {
      await createBeneficiary(values);
      router.replace('/wallets?tab=beneficiaries');
    } catch (error) {
      form.setError('root.server', {
        message: error instanceof Error ? error.message : 'Beneficiary could not be saved.',
      });
    }
  });

  return (
    <main className="mx-auto min-h-screen w-full max-w-[540px] px-4 py-5 sm:px-6 sm:py-8 [&>.brand]:mb-[38px]">
      <Link
        href="/dashboard"
        className="inline-block text-xl font-bold tracking-[-.04em] text-accent no-underline"
      >
        PaySplit
      </Link>
      <Card>
        <p className="text-[.8rem] font-bold uppercase tracking-[.12em] text-accent">
          External destination
        </p>
        <h1 className="my-[18px] max-w-[680px] text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04] tracking-[-.05em]">
          Add Beneficiary
        </h1>
        <p className="text-muted">
          Account numbers are encrypted by the API and masked in responses.
        </p>
        <form className="mt-6 grid gap-[9px]" onSubmit={submit} noValidate>
          {fields.map(([field, label]) => (
            <FieldGroup key={field}>
              <Label htmlFor={field}>{label}</Label>
              <Input
                id={field}
                type={field === 'accountNumber' ? 'password' : 'text'}
                inputMode={field === 'accountNumber' ? 'numeric' : undefined}
                autoComplete={field === 'accountNumber' ? 'off' : undefined}
                {...form.register(field)}
              />
              {form.formState.errors[field]?.message && (
                <p className="text-[.9rem] text-danger">{form.formState.errors[field]?.message}</p>
              )}
            </FieldGroup>
          ))}
          <p className="text-muted">
            Account-name lookup is not connected yet. Confirm recipient details with your bank
            before saving.
          </p>
          {form.formState.errors.root?.server && (
            <p role="alert" className="text-[.9rem] text-danger">
              {form.formState.errors.root.server.message}
            </p>
          )}
          <Button disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Saving…' : 'Save Beneficiary'}
          </Button>
        </form>
      </Card>
    </main>
  );
}
