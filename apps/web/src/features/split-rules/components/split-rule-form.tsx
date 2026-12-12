'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { FieldGroup } from '@/components/ui/field-group';
import { splitRuleSchema, type SplitRuleFormValues } from '../schemas/split-rule.schema';
import {
  createSplitRule,
  updateSplitRule,
  getBeneficiaryDestinations,
  getWalletDestinations,
  type SplitRule,
} from '../services/split-rules.service';

type SplitRuleFormProps = {
  embedded?: boolean;
  onCreated?: () => void;
  editingRule?: SplitRule;
};

/** Loads eligible destinations and sends validated integer amounts to the API. */
export function SplitRuleForm({ embedded = false, onCreated, editingRule }: SplitRuleFormProps) {
  const router = useRouter();
  const wallets = useQuery({ queryKey: ['wallets'], queryFn: getWalletDestinations });
  const beneficiaries = useQuery({
    queryKey: ['beneficiaries'],
    queryFn: getBeneficiaryDestinations,
  });
  const form = useForm<SplitRuleFormValues>({
    resolver: zodResolver(splitRuleSchema),
    defaultValues: {
      name: editingRule?.name ?? '',
      destinationType: editingRule?.beneficiary ? 'BENEFICIARY' : 'WALLET',
      destinationId: editingRule?.wallet?.id ?? editingRule?.beneficiary?.id ?? '',
      method: editingRule?.method ?? 'FIXED',
      amount:
        editingRule?.method === 'PERCENTAGE'
          ? (editingRule.percentageBps ?? 0) % 100 === 0
            ? String((editingRule.percentageBps ?? 0) / 100)
            : `${Math.floor((editingRule.percentageBps ?? 0) / 100)}.${String(
                (editingRule.percentageBps ?? 0) % 100,
              )
                .padStart(2, '0')
                .replace(/0+$/, '')}`
          : editingRule?.fixedMinor
            ? `${BigInt(editingRule.fixedMinor) / BigInt(100)}.${String(BigInt(editingRule.fixedMinor) % BigInt(100)).padStart(2, '0')}`
            : '',
      priority: String(editingRule?.priority ?? 1),
    },
  });
  const destinationType = useWatch({ control: form.control, name: 'destinationType' });
  const method = useWatch({ control: form.control, name: 'method' });
  const destinations =
    destinationType === 'WALLET' ? (wallets.data ?? []) : (beneficiaries.data ?? []);

  const goBack = () => {
    if (form.formState.isDirty && !window.confirm('Discard your unsaved split rule changes?'))
      return;
    router.push('/split-rules');
  };

  const submit = form.handleSubmit(async (values) => {
    try {
      if (editingRule) await updateSplitRule(editingRule.id, values);
      else await createSplitRule(values);
      if (onCreated) {
        onCreated();
      } else {
        router.replace('/split-rules');
      }
    } catch (error) {
      form.setError('root.server', {
        message: error instanceof Error ? error.message : 'The split rule could not be saved.',
      });
    }
  });

  const formContents =
    wallets.isLoading || beneficiaries.isLoading ? (
      <p className="m-0 py-8 text-center text-sm text-[#74808c]" role="status">
        Loading Wallets and Beneficiaries…
      </p>
    ) : wallets.error || beneficiaries.error ? (
      <p className="m-0 rounded-lg bg-rose-50 p-3 text-sm text-rose-700" role="alert">
        {(wallets.error ?? beneficiaries.error)?.message}
      </p>
    ) : (
      <form className="grid gap-4" onSubmit={submit} noValidate>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_120px]">
          <FieldGroup>
            <Label htmlFor="rule-name">Rule name</Label>
            <Input
              autoComplete="off"
              id="rule-name"
              maxLength={80}
              placeholder="e.g. Monthly rent"
              {...form.register('name')}
            />
            {form.formState.errors.name && (
              <p className="m-0 text-xs text-rose-700" role="alert">
                {form.formState.errors.name.message}
              </p>
            )}
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="rule-priority">Priority</Label>
            <Input
              id="rule-priority"
              inputMode="numeric"
              min="1"
              type="number"
              {...form.register('priority')}
            />
          </FieldGroup>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup>
            <Label htmlFor="destination-type">Destination type</Label>
            <select
              className="min-h-10 w-full rounded-md border border-[#dfe5e9] bg-white px-3 text-sm text-[#26323d] outline-none focus:border-[#28a8f2] focus:ring-2 focus:ring-[#28a8f2]/20"
              id="destination-type"
              {...form.register('destinationType', {
                onChange: () => form.setValue('destinationId', ''),
              })}
            >
              <option value="WALLET">Wallet</option>
              <option value="BENEFICIARY">Beneficiary</option>
            </select>
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="destination-id">Destination</Label>
            <select
              className="min-h-10 w-full rounded-md border border-[#dfe5e9] bg-white px-3 text-sm text-[#26323d] outline-none focus:border-[#28a8f2] focus:ring-2 focus:ring-[#28a8f2]/20"
              id="destination-id"
              {...form.register('destinationId')}
            >
              <option value="">Choose a destination</option>
              {destinations.map((destination) => (
                <option key={destination.id} value={destination.id}>
                  {destination.name}
                </option>
              ))}
            </select>
            {form.formState.errors.destinationId && (
              <p className="m-0 text-xs text-rose-700" role="alert">
                Select a destination.
              </p>
            )}
          </FieldGroup>
        </div>

        {destinations.length === 0 && (
          <p className="m-0 rounded-lg bg-[#f7f9fb] p-3 text-sm text-[#65717c]">
            No {destinationType === 'WALLET' ? 'Wallets' : 'Beneficiaries'} are available. Create
            one before adding this rule.
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldGroup>
            <Label htmlFor="allocation-method">Allocation method</Label>
            <select
              className="min-h-10 w-full rounded-md border border-[#dfe5e9] bg-white px-3 text-sm text-[#26323d] outline-none focus:border-[#28a8f2] focus:ring-2 focus:ring-[#28a8f2]/20"
              id="allocation-method"
              {...form.register('method')}
            >
              <option value="FIXED">Fixed amount</option>
              <option value="PERCENTAGE">Percentage</option>
            </select>
          </FieldGroup>
          <FieldGroup>
            <Label htmlFor="allocation-value">
              {method === 'FIXED' ? 'Amount (NGN)' : 'Percentage of salary'}
            </Label>
            <Input
              id="allocation-value"
              inputMode="decimal"
              placeholder={method === 'FIXED' ? '1000.00' : '10'}
              {...form.register('amount')}
            />
            {form.formState.errors.amount && (
              <p className="m-0 text-xs text-rose-700" role="alert">
                {form.formState.errors.amount.message}
              </p>
            )}
          </FieldGroup>
        </div>

        <p className="m-0 text-xs leading-5 text-[#7c8792]">
          Percentage rules use the original salary amount. Fixed amounts are allocated in full or
          skipped if funds are insufficient.
        </p>

        {form.formState.errors.root?.server && (
          <p className="m-0 rounded-lg bg-rose-50 p-3 text-sm text-rose-700" role="alert">
            {form.formState.errors.root.server.message}
          </p>
        )}

        <Button
          className="min-h-10 w-full rounded-md bg-[#28a8f2] text-sm font-semibold hover:bg-[#168fd7]"
          disabled={form.formState.isSubmitting || destinations.length === 0}
        >
          {form.formState.isSubmitting
            ? 'Saving rule…'
            : editingRule
              ? 'Save Changes'
              : 'Create Split Rule'}
        </Button>
      </form>
    );

  if (embedded) return formContents;

  return (
    <main className="mx-auto min-h-screen w-full max-w-[540px] px-4 py-5 sm:px-6 sm:py-8">
      <Card>
        <button
          aria-label="Back to split rules"
          className="mb-4 inline-flex min-h-10 items-center gap-2 rounded-md px-2 text-sm font-medium text-[#526170] hover:bg-[#f3f7fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28a8f2]"
          onClick={goBack}
          type="button"
        >
          <ArrowLeft aria-hidden="true" size={18} />
          Back to Split Rules
        </button>
        <h1 className="m-0 font-arimo text-3xl font-normal text-[#18212b]">
          {editingRule ? 'Edit Split Rule' : 'Create Split Rule'}
        </h1>
        <p className="mb-5 mt-2 text-sm leading-6 text-[#74808c]">
          Configure where part of a confirmed salary should go.
        </p>
        {formContents}
      </Card>
    </main>
  );
}
