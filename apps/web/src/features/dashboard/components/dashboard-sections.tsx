'use client';

import Link from 'next/link';
import { Children, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatMinorUnits } from '@/lib/format-money';
import type { Beneficiary, Collection, Kyc, Rule, Transaction, Wallet } from '../types';

/** Shows the collection-account state and offers provisioning only when retry is allowed. */
export function CollectionAccountSection({
  data,
  loading,
  error,
  onProvision,
  pending,
  mutationError,
}: {
  data: Collection | null | undefined;
  loading: boolean;
  error?: string;
  onProvision: (identity: { firstName: string; lastName: string; phone: string }) => void;
  pending: boolean;
  mutationError?: string;
}) {
  return (
    <>
      <div className="mt-10 flex items-center justify-between gap-3 border-b border-border">
        <h2 className="text-[1.3rem]">Salary collection account</h2>
      </div>
      {loading ? (
        <p className="text-muted" role="status">
          Loading collection account…
        </p>
      ) : error ? (
        <p role="alert" className="text-[.9rem] text-danger">
          {error}
        </p>
      ) : data?.status === 'ACTIVE' ? (
        <div className="my-7 rounded-[10px] border border-border bg-surface px-5 py-[18px] leading-[1.6] text-muted [&>strong]:block [&>strong]:text-foreground [&>p:last-child]:mb-0">
          <strong>{data.accountName ?? 'Paystack collection account'}</strong>
          <p>
            {data.bankName} · {data.accountNumberMasked}
          </p>
          <p>
            Account number: {data.accountNumber} · {data.currency}
          </p>
        </div>
      ) : (
        <CollectionAccountRequest
          data={data}
          onProvision={onProvision}
          pending={pending}
          error={mutationError}
        />
      )}
    </>
  );
}

/** Collects the minimal identity fields required by the provider's account assignment flow. */
function CollectionAccountRequest({
  data,
  onProvision,
  pending,
  error,
}: {
  data: Collection | null | undefined;
  onProvision: (identity: { firstName: string; lastName: string; phone: string }) => void;
  pending: boolean;
  error?: string;
}) {
  return (
    <div className="my-7 rounded-[10px] border border-border bg-surface px-5 py-[18px] leading-[1.6] text-muted [&>strong]:block [&>strong]:text-foreground [&>p:last-child]:mb-0">
      <strong>
        {data?.status === 'PENDING'
          ? 'Collection account assignment pending'
          : 'Create a test collection account'}
      </strong>
      <p>
        Paystack Test Mode only. A confirmed bank payment event is required before salary
        processing.
      </p>
      {(!data || data.status === 'FAILED') && (
        <form
          className="mt-6 grid gap-[9px]"
          onSubmit={(event) => {
            event.preventDefault();
            const values = new FormData(event.currentTarget);
            onProvision({
              firstName: String(values.get('firstName') ?? ''),
              lastName: String(values.get('lastName') ?? ''),
              phone: String(values.get('phone') ?? ''),
            });
          }}
          noValidate
        >
          <Label htmlFor="firstName">First name</Label>
          <Input id="firstName" name="firstName" />
          <Label htmlFor="lastName">Last name</Label>
          <Input id="lastName" name="lastName" />
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" inputMode="tel" placeholder="+2348012345678" />
          {error && (
            <p className="text-[.9rem] text-danger" role="alert">
              {error}
            </p>
          )}
          <Button disabled={pending}>{pending ? 'Requesting…' : 'Request test account'}</Button>
        </form>
      )}
    </div>
  );
}

/** Shows server-owned KYC status and links users to the hosted verification flow. */
export function KycSummary({
  data,
  loading,
  error,
}: {
  data?: Kyc;
  loading: boolean;
  error?: string;
}) {
  return (
    <>
      <div className="mt-10 flex items-center justify-between gap-3 border-b border-border">
        <h2 className="text-[1.3rem]">Identity verification</h2>
      </div>
      {loading ? (
        <p className="text-muted" role="status">
          Loading verification status…
        </p>
      ) : error ? (
        <p className="text-[.9rem] text-danger" role="alert">
          {error}
        </p>
      ) : (
        <div className="my-7 rounded-[10px] border border-border bg-surface px-5 py-[18px] leading-[1.6] text-muted [&>strong]:block [&>strong]:text-foreground [&>p:last-child]:mb-0">
          <strong>Status: {data?.status ?? 'NOT_STARTED'}</strong>
          <p>
            {data?.status === 'APPROVED'
              ? 'Your identity is verified.'
              : data?.providerConfigured
                ? 'Complete Dojah identity checks to enable financial execution.'
                : 'KYC provider setup is incomplete. Contact support to continue.'}
          </p>
          {data?.status !== 'APPROVED' && data?.providerConfigured && (
            <Link
              className="inline-flex min-h-[38px] items-center rounded-[7px] border border-border bg-transparent px-3 text-foreground no-underline"
              href="/kyc"
            >
              Continue verification
            </Link>
          )}
        </div>
      )}
    </>
  );
}

/** Displays saved Wallets and balances returned by the ledger-backed API. */
export function WalletSummary({
  items,
  loading,
  error,
}: {
  items?: Wallet[];
  loading: boolean;
  error?: string;
}) {
  return (
    <SummarySection
      title="Wallets"
      action={
        <Link
          className="inline-flex min-h-[38px] items-center rounded-[7px] border border-border bg-transparent px-3 text-foreground no-underline"
          href="/wallets"
        >
          Add Wallet
        </Link>
      }
      loading={loading}
      error={error}
      emptyTitle="No Wallets yet"
      emptyText="Create a Wallet to prepare a savings destination. No balance is shown until a ledger allocation exists."
    >
      {items?.map((wallet) => (
        <li
          className="flex items-center justify-between gap-4 rounded-[9px] border border-border bg-surface px-[18px] py-4 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-1"
          key={wallet.id}
        >
          <strong>{wallet.name}</strong>
          <span>{wallet.category}</span>
          <span>{formatMinorUnits(wallet.balanceMinor, wallet.currency)}</span>
        </li>
      ))}
    </SummarySection>
  );
}

/** Displays external destinations using only masked account identifiers. */
export function BeneficiarySummary({
  items,
  loading,
  error,
}: {
  items?: Beneficiary[];
  loading: boolean;
  error?: string;
}) {
  return (
    <SummarySection
      title="Beneficiaries"
      action={
        <Link
          className="inline-flex min-h-[38px] items-center rounded-[7px] border border-border bg-transparent px-3 text-foreground no-underline"
          href="/wallets?tab=beneficiaries"
        >
          Add Beneficiary
        </Link>
      }
      loading={loading}
      error={error}
      emptyTitle="No Beneficiaries yet"
      emptyText="Add an external destination to use in a split rule."
    >
      {items?.map((person) => (
        <li
          className="flex items-center justify-between gap-4 rounded-[9px] border border-border bg-surface px-[18px] py-4 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-1"
          key={person.id}
        >
          <strong>{person.name}</strong>
          <span>
            {person.bankName ?? person.category} · •••• {person.accountNumberLast4 ?? '••••'}
          </span>
          <span>{person.currency}</span>
        </li>
      ))}
    </SummarySection>
  );
}

/** Displays allocation rule state and exposes the existing pause action. */
export function SplitRuleSummary({
  items,
  loading,
  error,
  onPause,
  pending,
  mutationError,
}: {
  items?: Rule[];
  loading: boolean;
  error?: string;
  onPause: (id: string) => void;
  pending: boolean;
  mutationError?: string;
}) {
  return (
    <SummarySection
      title="Split rules"
      action={
        <Link
          className="inline-flex min-h-[38px] items-center rounded-[7px] border border-border bg-transparent px-3 text-foreground no-underline"
          href="/split-rules/new"
        >
          Add split rule
        </Link>
      }
      loading={loading}
      error={error}
      emptyTitle="No split rules yet"
      emptyText="Rules can be created after you add a Wallet or Beneficiary."
    >
      {items?.map((rule) => (
        <li
          className="flex items-center justify-between gap-4 rounded-[9px] border border-border bg-surface px-[18px] py-4 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-1"
          key={rule.id}
        >
          <strong>{rule.name}</strong>
          <span>{rule.method}</span>
          <span>
            Priority {rule.priority} · {rule.isActive ? 'Active' : 'Paused'}
          </span>
          {rule.isActive && (
            <Button variant="secondary" disabled={pending} onClick={() => onPause(rule.id)}>
              Pause
            </Button>
          )}
        </li>
      ))}
      {mutationError && (
        <p className="text-[.9rem] text-danger" role="alert">
          {mutationError}
        </p>
      )}
    </SummarySection>
  );
}

/** Presents persisted financial activity and only exposes actions allowed by current status. */
export function RecentActivity({
  items,
  loading,
  error,
  kycApproved,
  onRun,
  runPending,
  runError,
}: {
  items?: Transaction[];
  loading: boolean;
  error?: string;
  kycApproved: boolean;
  onRun: (id: string) => void;
  runPending: boolean;
  runError?: string;
}) {
  return (
    <SummarySection
      title="Recent financial activity"
      action={
        <Link
          className="inline-flex min-h-[38px] items-center rounded-[7px] border border-border bg-transparent px-3 text-foreground no-underline"
          href="/transactions"
        >
          View history
        </Link>
      }
      loading={loading}
      error={error}
      emptyTitle="No financial activity yet"
      emptyText="Only confirmed salary receipts and recorded ledger activity appear here."
      loadingText="Loading transaction history…"
    >
      {items?.map((item) => (
        <li
          className="flex items-center justify-between gap-4 rounded-[9px] border border-border bg-surface px-[18px] py-4 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-1"
          key={`${item.type}-${item.id}`}
        >
          <strong>{item.type.replaceAll('_', ' ')}</strong>
          <span>
            {item.details.beneficiaryName ?? item.details.destinationName ?? item.reference}
          </span>
          <span>
            {formatMinorUnits(item.amountMinor, item.currency)} · {item.status}
          </span>
          {item.type === 'SALARY_RECEIPT' &&
            item.details.executionStatus === 'BLOCKED' &&
            !kycApproved && <span>KYC approval required before Run Now.</span>}
          {item.type === 'SALARY_RECEIPT' &&
            item.details.executionStatus === 'BLOCKED' &&
            kycApproved && (
              <Button variant="secondary" disabled={runPending} onClick={() => onRun(item.id)}>
                Run Now
              </Button>
            )}
          {item.type === 'BENEFICIARY_TRANSFER' && item.details.requiresReconciliation && (
            <Link
              className="inline-flex min-h-[38px] items-center rounded-[7px] border border-border bg-transparent px-3 text-foreground no-underline"
              href={`/transactions/${item.id}`}
            >
              Review status
            </Link>
          )}
        </li>
      ))}
      {runError && (
        <p className="text-[.9rem] text-danger" role="alert">
          {runError}
        </p>
      )}
    </SummarySection>
  );
}

/** Shares the dashboard loading, error, list and empty-state layout across independent sections. */
function SummarySection({
  title,
  action,
  loading,
  error,
  emptyTitle,
  emptyText,
  loadingText = 'Loading…',
  children,
}: {
  title: string;
  action: ReactNode;
  loading: boolean;
  error?: string;
  emptyTitle: string;
  emptyText: string;
  loadingText?: string;
  children: ReactNode;
}) {
  const content = loading ? (
    <p className="text-muted" role="status">
      {loadingText}
    </p>
  ) : error ? (
    <p role="alert" className="text-[.9rem] text-danger">
      {error}
    </p>
  ) : Children.count(children) > 0 ? (
    <ul className="grid list-none gap-[10px] p-0 [&>li]:flex [&>li]:items-center [&>li]:justify-between [&>li]:gap-4 [&>li]:rounded-[9px] [&>li]:border [&>li]:border-border [&>li]:bg-surface [&>li]:px-[18px] [&>li]:py-4 [&>li_span]:text-[.9rem] [&>li_span]:text-muted max-[600px]:[&>li]:items-start max-[600px]:[&>li]:flex-col max-[600px]:[&>li]:gap-1">
      {children}
    </ul>
  ) : (
    <div className="my-7 rounded-[10px] border border-border bg-surface px-5 py-[18px] leading-[1.6] text-muted [&>strong]:block [&>strong]:text-foreground [&>p:last-child]:mb-0">
      <strong>{emptyTitle}</strong>
      <p>{emptyText}</p>
    </div>
  );
  return (
    <>
      <div className="mt-10 flex items-center justify-between gap-3 border-b border-border">
        <h2 className="text-[1.3rem]">{title}</h2>
        {action}
      </div>
      {content}
    </>
  );
}
