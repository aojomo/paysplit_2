'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FieldGroup } from '@/components/ui/field-group';
import { Label } from '@/components/ui/label';
import {
  beneficiarySchema,
  type BeneficiaryFormValues,
} from '@/features/beneficiaries/schemas/beneficiary.schema';
import { walletSchema, type WalletFormValues } from '../schemas/wallet.schema';

type DialogBase = { onClose: () => void };

type CreateWalletDialogProps = DialogBase & {
  onSave: (values: WalletFormValues) => Promise<void>;
};

export function CreateWalletDialog({ onClose, onSave }: CreateWalletDialogProps) {
  const [saving, setSaving] = useState(false);
  const form = useForm<WalletFormValues>({
    resolver: zodResolver(walletSchema),
    defaultValues: { name: '', category: 'Savings', description: '', target: '' },
  });

  const submit = form.handleSubmit(async (values) => {
    setSaving(true);
    try {
      await onSave(values);
      onClose();
    } catch (error) {
      form.setError('root.server', {
        message: error instanceof Error ? error.message : 'Wallet could not be created.',
      });
    } finally {
      setSaving(false);
    }
  });

  return (
    <DestinationDialog onClose={onClose} title="Create New Wallet">
      <form className="grid gap-3" noValidate onSubmit={submit}>
        <FieldGroup>
          <Label htmlFor="wallet-name">Wallet name</Label>
          <Input autoComplete="off" id="wallet-name" maxLength={80} {...form.register('name')} />
          <FieldError message={form.formState.errors.name?.message} />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="wallet-category">Category</Label>
          <Input id="wallet-category" maxLength={40} {...form.register('category')} />
          <FieldError message={form.formState.errors.category?.message} />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="wallet-target">Target amount (optional)</Label>
          <Input
            id="wallet-target"
            inputMode="decimal"
            placeholder="0.00"
            {...form.register('target')}
          />
          <FieldError message={form.formState.errors.target?.message} />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="wallet-description">Description (optional)</Label>
          <Input id="wallet-description" maxLength={500} {...form.register('description')} />
          <FieldError message={form.formState.errors.description?.message} />
        </FieldGroup>
        <p className="m-0 text-xs leading-5 text-[#77838e]">
          Targets are informational and never lock your Wallet balance.
        </p>
        <FieldError message={form.formState.errors.root?.server?.message} />
        <div className="mt-1 grid grid-cols-2 gap-2">
          <Button
            className="min-h-10 border-[#e1e7ec] text-sm"
            onClick={onClose}
            type="button"
            variant="secondary"
          >
            Cancel
          </Button>
          <Button
            className="min-h-10 rounded-lg bg-[#28a8f2] text-sm"
            disabled={saving}
            type="submit"
          >
            {saving ? 'Creating…' : 'Create Wallet'}
          </Button>
        </div>
      </form>
    </DestinationDialog>
  );
}

type AddBeneficiaryDialogProps = DialogBase & {
  onSave: (values: BeneficiaryFormValues) => Promise<void>;
};

export function AddBeneficiaryDialog({ onClose, onSave }: AddBeneficiaryDialogProps) {
  const [saving, setSaving] = useState(false);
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
    setSaving(true);
    try {
      await onSave(values);
      onClose();
    } catch (error) {
      form.setError('root.server', {
        message: error instanceof Error ? error.message : 'Beneficiary could not be added.',
      });
    } finally {
      setSaving(false);
    }
  });

  return (
    <DestinationDialog onClose={onClose} title="Add Beneficiary">
      <form className="grid gap-3" noValidate onSubmit={submit}>
        <div className="grid grid-cols-2 gap-3">
          <FieldGroup>
            <Label htmlFor="beneficiary-name">Recipient name</Label>
            <Input
              autoComplete="off"
              id="beneficiary-name"
              maxLength={100}
              {...form.register('name')}
            />
            <FieldError message={form.formState.errors.name?.message} />
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="beneficiary-category">Category</Label>
            <Input id="beneficiary-category" maxLength={40} {...form.register('category')} />
            <FieldError message={form.formState.errors.category?.message} />
          </FieldGroup>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <FieldGroup>
            <Label htmlFor="beneficiary-bank">Bank</Label>
            <Input id="beneficiary-bank" maxLength={100} {...form.register('bankName')} />
            <FieldError message={form.formState.errors.bankName?.message} />
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="beneficiary-bank-code">Bank code</Label>
            <Input id="beneficiary-bank-code" maxLength={20} {...form.register('bankCode')} />
            <FieldError message={form.formState.errors.bankCode?.message} />
          </FieldGroup>
        </div>
        <FieldGroup>
          <Label htmlFor="beneficiary-account-name">Account name</Label>
          <Input id="beneficiary-account-name" maxLength={100} {...form.register('accountName')} />
          <FieldError message={form.formState.errors.accountName?.message} />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="beneficiary-account-number">Account number</Label>
          <Input
            autoComplete="off"
            id="beneficiary-account-number"
            inputMode="numeric"
            maxLength={20}
            type="password"
            {...form.register('accountNumber')}
          />
          <FieldError message={form.formState.errors.accountNumber?.message} />
        </FieldGroup>
        <FieldGroup>
          <Label htmlFor="beneficiary-narration">Narration (optional)</Label>
          <Input id="beneficiary-narration" maxLength={100} {...form.register('narration')} />
          <FieldError message={form.formState.errors.narration?.message} />
        </FieldGroup>
        <p className="m-0 text-xs leading-5 text-[#77838e]">
          Account numbers are encrypted by PaySplit and masked after saving. Recipient name
          verification is not connected.
        </p>
        <FieldError message={form.formState.errors.root?.server?.message} />
        <div className="mt-1 grid grid-cols-2 gap-2">
          <Button
            className="min-h-10 border-[#e1e7ec] text-sm"
            onClick={onClose}
            type="button"
            variant="secondary"
          >
            Cancel
          </Button>
          <Button
            className="min-h-10 rounded-lg bg-[#28a8f2] text-sm"
            disabled={saving}
            type="submit"
          >
            {saving ? 'Saving…' : 'Add Beneficiary'}
          </Button>
        </div>
      </form>
    </DestinationDialog>
  );
}

function DestinationDialog({
  children,
  onClose,
  title,
}: DialogBase & { children: ReactNode; title: string }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#101820]/45 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="destination-dialog-title"
        aria-modal="true"
        className="my-auto w-full max-w-[480px] rounded-xl bg-white p-5 shadow-[0_24px_70px_rgba(15,27,39,.24)] sm:p-6"
        role="dialog"
      >
        <header className="mb-5 flex items-center justify-between gap-3">
          <h2 className="m-0 text-lg font-semibold text-[#26323d]" id="destination-dialog-title">
            {title}
          </h2>
          <button
            aria-label="Close dialog"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-[#74808c] hover:bg-[#f4f7fa]"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={17} />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="m-0 text-xs text-red-700" role="alert">
      {message}
    </p>
  );
}
