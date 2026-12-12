'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Circle, RefreshCw, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Beneficiary, Collection, Rule, User, Wallet } from '../types';

const profileSchema = z.object({
  firstName: z.string().trim().min(1, 'Enter your first name.').max(80),
  lastName: z.string().trim().min(1, 'Enter your last name.').max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{8,11}$/, 'Enter a valid Nigerian mobile number.'),
});
type ProfileValues = z.infer<typeof profileSchema>;

const steps = ['Your details', 'Salary account', 'Split setup', 'Review'];

type SalarySetupWizardProps = {
  open: boolean;
  onClose: () => void;
  user?: User;
  collection?: Collection | null;
  collectionLoading: boolean;
  collectionError?: string;
  wallets?: Wallet[];
  beneficiaries?: Beneficiary[];
  rules?: Rule[];
  pending: boolean;
  provisionError?: string;
  onProvision: (input: { firstName: string; lastName: string; phone: string }) => Promise<unknown>;
  onRefresh: () => void;
  demoEnabled: boolean;
  demoPending: boolean;
  onSimulateSalary: (amountMinor: string, idempotencyKey: string) => Promise<unknown>;
};

/** Guides users through saved profile details, provider account assignment, and existing splits. */
export function SalarySetupWizard({
  open,
  onClose,
  user,
  collection,
  collectionLoading,
  collectionError,
  wallets = [],
  beneficiaries = [],
  rules = [],
  pending,
  provisionError,
  onProvision,
  onRefresh,
  demoEnabled,
  demoPending,
  onSimulateSalary,
}: SalarySetupWizardProps) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [demoAmountMinor, setDemoAmountMinor] = useState('25000000');
  const [demoIdempotencyKey, setDemoIdempotencyKey] = useState<string | null>(null);
  const [demoMessage, setDemoMessage] = useState('');
  const [demoError, setDemoError] = useState('');
  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { firstName: '', lastName: '', phone: '' },
  });
  const resetForm = form.reset;

  useEffect(() => {
    if (!open) return;
    resetForm({
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
      phone: user?.phone?.replace(/^\+?234/, '') ?? '',
    });
  }, [open, resetForm, user?.firstName, user?.lastName, user?.phone]);

  const submitProfile = form.handleSubmit(async (values) => {
    try {
      await onProvision({
        firstName: values.firstName,
        lastName: values.lastName,
        phone: `+234${values.phone}`,
      });
      setStep(1);
    } catch {
      // Mutation errors are rendered beside the submit action.
    }
  });

  const finish = () => {
    setStep(0);
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[250] grid place-items-center overflow-y-auto bg-[#111923]/55 px-3 py-5 backdrop-blur-[2px] sm:px-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !pending) onClose();
      }}
    >
      <motion.section
        animate={{ opacity: 1, y: 0, scale: 1 }}
        aria-labelledby="salary-setup-title"
        aria-modal="true"
        className="my-auto w-full max-w-[540px] rounded-[14px] bg-white px-4 pb-4 pt-5 shadow-[0_20px_70px_rgba(0,0,0,.26)] sm:px-7 sm:pb-6 sm:pt-6"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 10, scale: 0.99 }}
        role="dialog"
        transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[.13em] text-[#168fd4]">
              Setup checklist
            </p>
            <h2
              className="m-0 text-[19px] font-semibold tracking-[-.02em] text-[#17212b]"
              id="salary-setup-title"
            >
              Configure your salary
            </h2>
            <p className="mb-0 mt-1 text-xs text-[#7c8792]">
              Set up the account that receives confirmed salary payments.
            </p>
          </div>
          <button
            aria-label="Close salary setup"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-[#7c8792] hover:bg-[#f2f5f7]"
            disabled={pending}
            onClick={onClose}
            type="button"
          >
            <X size={17} />
          </button>
        </div>

        <ol
          aria-label="Salary setup progress"
          className="mb-5 grid list-none grid-cols-4 gap-1 p-0"
        >
          {steps.map((label, index) => {
            const completed = index < step || (index === 1 && collection?.status === 'ACTIVE');
            const current = index === step;
            return (
              <li className="min-w-0" key={label}>
                <div className="flex items-center">
                  <span
                    aria-current={current ? 'step' : undefined}
                    className={`grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${completed ? 'bg-[#2aa4eb] text-white' : current ? 'border-2 border-[#2aa4eb] bg-[#eff8fe] text-[#168fd4]' : 'border border-[#dce3e9] bg-white text-[#9aa4ad]'}`}
                  >
                    {completed ? <Check size={14} /> : index + 1}
                  </span>
                  {index < steps.length - 1 && (
                    <span
                      className={`mx-1 h-px flex-1 ${index < step ? 'bg-[#2aa4eb]' : 'bg-[#e5e9ed]'}`}
                    />
                  )}
                </div>
                <span
                  className={`mt-1 block truncate text-[9px] sm:text-[10px] ${current ? 'font-semibold text-[#26323d]' : 'text-[#89939d]'}`}
                >
                  {label}
                </span>
              </li>
            );
          })}
        </ol>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduceMotion ? 0 : -8 }}
            initial={{ opacity: 0, x: reduceMotion ? 0 : 8 }}
            key={step}
            transition={{ duration: reduceMotion ? 0 : 0.15 }}
          >
            {step === 0 && (
              <form className="grid gap-3" noValidate onSubmit={submitProfile}>
                <div>
                  <h3 className="m-0 text-sm font-semibold text-[#26323d]">
                    Account holder details
                  </h3>
                  <p className="mb-0 mt-1 text-[11px] leading-5 text-[#7c8792]">
                    Use the name and phone number associated with your collection account.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="First name" error={form.formState.errors.firstName?.message}>
                    <Input autoComplete="given-name" {...form.register('firstName')} />
                  </Field>
                  <Field label="Last name" error={form.formState.errors.lastName?.message}>
                    <Input autoComplete="family-name" {...form.register('lastName')} />
                  </Field>
                </div>
                <Field label="Mobile phone number" error={form.formState.errors.phone?.message}>
                  <div className="flex h-10 overflow-hidden rounded-md border border-input focus-within:ring-2 focus-within:ring-ring">
                    <span
                      aria-label="Nigeria country code"
                      className="flex shrink-0 items-center gap-1.5 border-r border-input bg-[#f7f9fb] px-3 text-xs text-[#53616d]"
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-4 place-items-center rounded-full bg-[#e5f5ec] text-[8px] font-bold text-[#28784f]"
                      >
                        NG
                      </span>{' '}
                      +234
                    </span>
                    <input
                      autoComplete="tel-national"
                      className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#a2aab2]"
                      inputMode="numeric"
                      placeholder="803 456 7890"
                      {...form.register('phone')}
                    />
                  </div>
                </Field>
                {provisionError && (
                  <p className="m-0 text-xs text-rose-700" role="alert">
                    {provisionError}
                  </p>
                )}
                <Button
                  className="mt-2 min-h-10 w-full bg-[#31a8f3] text-[13px] hover:bg-[#168fd4]"
                  disabled={pending}
                >
                  {pending ? 'Requesting account…' : 'Continue'}
                  {!pending && <ArrowRight className="ml-1" size={15} />}
                </Button>
              </form>
            )}

            {step === 1 && (
              <div className="grid gap-4">
                <div>
                  <h3 className="m-0 text-sm font-semibold text-[#26323d]">
                    Salary collection account
                  </h3>
                  <p className="mb-0 mt-1 text-[11px] leading-5 text-[#7c8792]">
                    Account information is shown only after Paystack confirms the assignment.
                  </p>
                </div>
                {collectionLoading ? (
                  <p
                    className="m-0 rounded-lg bg-[#f6f8fa] p-4 text-xs text-[#77838e]"
                    role="status"
                  >
                    Checking account status…
                  </p>
                ) : collectionError ? (
                  <p className="m-0 rounded-lg bg-rose-50 p-4 text-xs text-rose-700" role="alert">
                    {collectionError}
                  </p>
                ) : collection?.status === 'ACTIVE' ? (
                  <div className="rounded-lg border border-[#dcefe5] bg-[#f3fbf7] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#26784f]">
                      <Check size={15} /> Account active
                    </div>
                    <p className="mb-0 mt-3 text-sm font-semibold text-[#26323d]">
                      {collection.provider === 'MOCK'
                        ? 'PaySplit Demo Account'
                        : (collection.bankName ?? 'Collection account')}
                    </p>
                    <p className="mb-0 mt-1 text-xs text-[#6f7b85]">
                      {collection.provider === 'MOCK'
                        ? 'Simulated account · no bank account number'
                        : `${collection.accountName ?? 'Account holder'} · ${collection.accountNumberMasked ?? 'Account number hidden'}`}
                    </p>
                    <p className="mb-0 mt-1 text-[10px] text-[#8a959e]">
                      {collection.provider === 'MOCK'
                        ? `${collection.currency} · Demo only; cannot receive real bank transfers`
                        : `${collection.currency} · Paystack test mode`}
                    </p>
                    {collection.provider === 'MOCK' && (
                      <p className="mb-0 mt-2 rounded-md bg-[#fff7e5] px-2.5 py-2 text-[10px] leading-4 text-[#775a1b]">
                        PaySplit Demo Account. This simulated account cannot receive real bank
                        transfers.
                      </p>
                    )}
                  </div>
                ) : collection?.status === 'PENDING' ? (
                  <div className="rounded-lg border border-[#f0e3c2] bg-[#fffaf0] p-4">
                    <p className="m-0 text-xs font-semibold text-[#8a641c]">Assignment pending</p>
                    <p className="mb-0 mt-1 text-[11px] leading-5 text-[#877858]">
                      Paystack has not confirmed the account yet. We will show its details after the
                      provider confirms assignment. No account details are assumed.
                    </p>
                    <button
                      className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#218aca]"
                      onClick={onRefresh}
                      type="button"
                    >
                      <RefreshCw size={12} /> Refresh status
                    </button>
                  </div>
                ) : (
                  <div className="rounded-lg border border-[#e7ebef] bg-[#f8fafb] p-4">
                    <p className="m-0 text-xs font-semibold text-[#37434e]">
                      Account is not active
                    </p>
                    <p className="mb-0 mt-1 text-[11px] leading-5 text-[#7c8792]">
                      Return to your details and try requesting the test collection account again.
                    </p>
                  </div>
                )}
                <WizardFooter
                  onBack={() => setStep(0)}
                  onNext={() => setStep(2)}
                  nextLabel="Continue"
                />
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-4">
                <div>
                  <h3 className="m-0 text-sm font-semibold text-[#26323d]">
                    Prepare your split setup
                  </h3>
                  <p className="mb-0 mt-1 text-[11px] leading-5 text-[#7c8792]">
                    Salary is allocated only after a payment is confirmed. Your current destinations
                    and rules are listed here.
                  </p>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <ChecklistCard
                    title="Wallets"
                    count={wallets.length}
                    items={wallets.map((wallet) => wallet.name)}
                    empty="No Wallets created yet."
                    href="/wallets/new"
                    action="Add Wallet"
                    onClose={onClose}
                  />
                  <ChecklistCard
                    title="Beneficiaries"
                    count={beneficiaries.length}
                    items={beneficiaries.map((beneficiary) => beneficiary.name)}
                    empty="No Beneficiaries added yet."
                    href="/beneficiaries/new"
                    action="Add Beneficiary"
                    onClose={onClose}
                  />
                </div>
                <div className="rounded-lg border border-[#e7ebef] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="m-0 text-xs font-semibold">Split rules</p>
                    <Link
                      className="text-[10px] font-semibold text-[#168fd4] no-underline"
                      href="/split-rules/new"
                      onClick={onClose}
                    >
                      Manage rules
                    </Link>
                  </div>
                  {rules.length ? (
                    <ul className="mb-0 mt-2 grid list-none gap-1 p-0">
                      {rules.slice(0, 3).map((rule) => (
                        <li
                          className="flex items-center justify-between gap-2 text-[10px] text-[#596671]"
                          key={rule.id}
                        >
                          <span className="truncate">
                            {rule.name} · {rule.method}
                          </span>
                          <span className={rule.isActive ? 'text-[#238252]' : 'text-[#89939d]'}>
                            {rule.isActive ? 'Active' : 'Paused'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mb-0 mt-2 text-[10px] text-[#89939d]">
                      No split rules configured.
                    </p>
                  )}
                </div>
                <WizardFooter
                  onBack={() => setStep(1)}
                  onNext={() => setStep(3)}
                  nextLabel="Continue"
                />
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-4">
                <div className="text-center">
                  <span
                    className={`mx-auto grid size-12 place-items-center rounded-full ${collection?.status === 'ACTIVE' ? 'bg-[#eaf8f0] text-[#27965f]' : 'bg-[#eff8fe] text-[#268fcc]'}`}
                  >
                    {collection?.status === 'ACTIVE' ? <Check size={23} /> : <Circle size={19} />}
                  </span>
                  <h3 className="mb-0 mt-3 text-base font-semibold text-[#26323d]">Setup review</h3>
                  <p className="mb-0 mt-1 text-[11px] text-[#7c8792]">
                    Your saved configuration at a glance.
                  </p>
                </div>
                <ul className="m-0 grid list-none gap-2 p-0">
                  <ReviewRow
                    label="Salary collection account"
                    value={
                      collection?.status === 'ACTIVE'
                        ? 'Active'
                        : collection?.status === 'PENDING'
                          ? 'Pending provider confirmation'
                          : 'Not active'
                    }
                  />
                  <ReviewRow label="Wallets" value={`${wallets.length} saved`} />
                  <ReviewRow label="Beneficiaries" value={`${beneficiaries.length} saved`} />
                  <ReviewRow
                    label="Active split rules"
                    value={`${rules.filter((rule) => rule.isActive).length} saved`}
                  />
                </ul>
                <p className="m-0 rounded-lg bg-[#f5f8fa] p-3 text-[10px] leading-4 text-[#71808b]">
                  Only confirmed salary receipts can trigger allocation. Expected or pending account
                  information does not create a payment or ledger entry.
                </p>
                {demoEnabled &&
                  collection?.provider === 'MOCK' &&
                  collection.status === 'ACTIVE' && (
                    <div className="grid gap-2 rounded-lg border border-[#cfe8f8] bg-[#f5fbff] p-3">
                      <div>
                        <p className="m-0 text-xs font-semibold text-[#26323d]">
                          Demo salary payment
                        </p>
                        <p className="mb-0 mt-1 text-[10px] leading-4 text-[#71808b]">
                          Simulated amount in kobo (up to ₦5,000,000). No bank transfer is made.
                        </p>
                      </div>
                      <label
                        className="grid gap-1 text-[11px] font-medium text-[#53606d]"
                        htmlFor="demo-salary-amount"
                      >
                        Amount in kobo
                        <Input
                          id="demo-salary-amount"
                          inputMode="numeric"
                          max="500000000"
                          min="1"
                          onChange={(event) => {
                            setDemoAmountMinor(event.target.value);
                            setDemoIdempotencyKey(null);
                            setDemoMessage('');
                            setDemoError('');
                          }}
                          pattern="[0-9]*"
                          value={demoAmountMinor}
                        />
                      </label>
                      {demoError && (
                        <p className="m-0 text-[11px] text-red-700" role="alert">
                          {demoError}
                        </p>
                      )}
                      {demoMessage && (
                        <p className="m-0 text-[11px] text-[#238252]" role="status">
                          {demoMessage}
                        </p>
                      )}
                      <Button
                        className="min-h-10 bg-[#31a8f3] text-[12px] hover:bg-[#168fd4]"
                        disabled={demoPending || !/^[1-9]\d*$/.test(demoAmountMinor)}
                        onClick={async () => {
                          setDemoError('');
                          setDemoMessage('');
                          try {
                            const idempotencyKey = demoIdempotencyKey ?? crypto.randomUUID();
                            setDemoIdempotencyKey(idempotencyKey);
                            await onSimulateSalary(demoAmountMinor, idempotencyKey);
                            setDemoMessage(
                              'Simulated salary recorded. Review the receipt and allocations in Transactions.',
                            );
                            setDemoIdempotencyKey(null);
                          } catch (error) {
                            setDemoError(
                              error instanceof Error
                                ? error.message
                                : 'Could not record the demo salary.',
                            );
                          }
                        }}
                        type="button"
                      >
                        {demoPending ? 'Recording…' : 'Simulate salary payment'}
                      </Button>
                    </div>
                  )}
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    className="min-h-10 border-[#dfe5eb] text-[12px]"
                    onClick={() => setStep(2)}
                    variant="secondary"
                  >
                    <ArrowLeft className="mr-1" size={14} /> Previous
                  </Button>
                  <Button
                    className="min-h-10 bg-[#31a8f3] text-[12px] hover:bg-[#168fd4]"
                    onClick={finish}
                  >
                    Finish setup <Check className="ml-1" size={14} />
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.section>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1 text-[11px] font-medium text-[#43515d]">
      {label}
      {children}
      {error && (
        <span className="text-[10px] font-normal text-rose-700" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

function WizardFooter({
  onBack,
  onNext,
  nextLabel,
}: {
  onBack: () => void;
  onNext: () => void;
  nextLabel: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <Button
        className="min-h-10 border-[#dfe5eb] text-[12px]"
        onClick={onBack}
        type="button"
        variant="secondary"
      >
        <ArrowLeft className="mr-1" size={14} /> Previous
      </Button>
      <Button
        className="min-h-10 bg-[#31a8f3] text-[12px] hover:bg-[#168fd4]"
        onClick={onNext}
        type="button"
      >
        {nextLabel} <ArrowRight className="ml-1" size={14} />
      </Button>
    </div>
  );
}

function ChecklistCard({
  title,
  count,
  items,
  empty,
  href,
  action,
  onClose,
}: {
  title: string;
  count: number;
  items: string[];
  empty: string;
  href: string;
  action: string;
  onClose: () => void;
}) {
  return (
    <div className="min-w-0 rounded-lg border border-[#e7ebef] p-3">
      <p className="m-0 text-xs font-semibold">
        {title}
        <span className="ml-1 font-normal text-[#89939d]">({count})</span>
      </p>
      {items.length ? (
        <ul className="mb-0 mt-2 grid list-none gap-1 p-0">
          {items.slice(0, 2).map((item) => (
            <li className="truncate text-[10px] text-[#687580]" key={item}>
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mb-0 mt-2 text-[10px] text-[#89939d]">{empty}</p>
      )}
      <Link
        className="mt-2 inline-block text-[10px] font-semibold text-[#168fd4] no-underline"
        href={href}
        onClick={onClose}
      >
        {action} <ArrowRight className="ml-0.5 inline" size={11} />
      </Link>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-lg border border-[#e9edf0] px-3 py-2.5">
      <span className="text-[11px] text-[#67747f]">{label}</span>
      <span className="text-right text-[11px] font-semibold text-[#37434e]">{value}</span>
    </li>
  );
}
