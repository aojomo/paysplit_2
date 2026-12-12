'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { FieldGroup } from '@/components/ui/field-group';
import { createWallet } from '../services/wallets.service';
import { walletSchema, type WalletFormValues } from '../schemas/wallet.schema';

/** Collects Wallet details; the feature service converts optional targets to minor units. */
export function WalletForm() {
  const router = useRouter();
  const form = useForm<WalletFormValues>({
    resolver: zodResolver(walletSchema),
    defaultValues: { name: '', category: 'Savings', description: '', target: '' },
  });
  const submit = form.handleSubmit(async (values) => {
    try {
      await createWallet(values);
      router.replace('/wallets');
    } catch (error) {
      form.setError('root.server', {
        message: error instanceof Error ? error.message : 'Wallet could not be saved.',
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
          Savings destination
        </p>
        <h1 className="my-[18px] max-w-[680px] text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04] tracking-[-.05em]">
          Create Wallet
        </h1>
        <p className="text-muted">A target is a guide only. It does not lock the Wallet balance.</p>
        <form className="mt-6 grid gap-[9px]" onSubmit={submit} noValidate>
          <FieldGroup>
            <Label htmlFor="name">Wallet name</Label>
            <Input id="name" maxLength={80} {...form.register('name')} />
            {form.formState.errors.name && (
              <p className="text-[.9rem] text-danger">{form.formState.errors.name.message}</p>
            )}
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="category">Category</Label>
            <Input id="category" maxLength={40} {...form.register('category')} />
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="description">Description (optional)</Label>
            <textarea
              className="min-h-11 w-full rounded-[7px] border border-input bg-surface px-3 py-[10px] text-foreground focus:border-accent focus:outline-[3px] focus:outline-ring"
              id="description"
              rows={3}
              maxLength={500}
              {...form.register('description')}
            />
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="target">Target amount in naira (optional)</Label>
            <Input
              id="target"
              inputMode="decimal"
              placeholder="0.00"
              {...form.register('target')}
            />
            {form.formState.errors.target && (
              <p className="text-[.9rem] text-danger">{form.formState.errors.target.message}</p>
            )}
          </FieldGroup>
          {form.formState.errors.root?.server && (
            <p role="alert" className="text-[.9rem] text-danger">
              {form.formState.errors.root.server.message}
            </p>
          )}
          <Button disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Saving…' : 'Save Wallet'}
          </Button>
        </form>
      </Card>
    </main>
  );
}
