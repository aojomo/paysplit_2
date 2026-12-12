'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { formatMinorUnits } from '@/lib/format-money';
import { useTransactionDetails } from '../hooks/use-transaction-details';
import type { Transaction } from '../types';

type TransactionDetailDrawerProps = {
  id: string;
  onClose: () => void;
};

/** Owner-scoped transaction details shown in the history side panel. */
export function TransactionDetailDrawer({ id, onClose }: TransactionDetailDrawerProps) {
  const { transaction, run, reconcile, simulate, demoStatus } = useTransactionDetails(id);
  const data = transaction.data;
  const canRun = data?.type === 'SALARY_RECEIPT' && data.details.executionStatus === 'BLOCKED';
  const canReconcile = data?.type === 'BENEFICIARY_TRANSFER' && data.details.requiresReconciliation;
  const canSimulate =
    data?.type === 'BENEFICIARY_TRANSFER' &&
    demoStatus.data?.enabled === true &&
    data.details.provider === 'MOCK' &&
    ['PROCESSING', 'REQUIRES_RECONCILIATION'].includes(data.status);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#101820]/40"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        aria-labelledby="transaction-detail-title"
        aria-modal="true"
        className="flex h-full w-full max-w-[430px] flex-col overflow-y-auto bg-white shadow-[-12px_0_36px_rgba(18,30,42,.14)]"
        role="dialog"
      >
        <div className="flex items-center justify-between border-b border-[#edf0f3] px-5 py-4">
          <h2 className="m-0 text-sm font-semibold text-[#26323d]" id="transaction-detail-title">
            Transaction details
          </h2>
          <button
            aria-label="Close transaction details"
            className="grid size-8 place-items-center rounded-lg text-[#74808c] hover:bg-[#f4f7fa]"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={17} />
          </button>
        </div>

        {transaction.isLoading ? (
          <p className="m-0 px-5 py-10 text-center text-sm text-[#74808c]" role="status">
            Loading transaction details…
          </p>
        ) : transaction.error ? (
          <p className="m-0 px-5 py-10 text-center text-sm text-red-700" role="alert">
            {transaction.error.message}
          </p>
        ) : data ? (
          <TransactionDetailContent
            canReconcile={Boolean(canReconcile)}
            canRun={Boolean(canRun)}
            canSimulate={Boolean(canSimulate)}
            data={data}
            errorMessage={run.error?.message ?? reconcile.error?.message ?? simulate.error?.message}
            isReconciling={reconcile.isPending}
            isSimulating={simulate.isPending}
            isRunning={run.isPending}
            onReconcile={() => reconcile.mutate()}
            onRun={() => run.mutate()}
            onSimulate={(status) => simulate.mutate(status)}
          />
        ) : (
          <p className="m-0 px-5 py-10 text-center text-sm text-[#74808c]">
            Transaction not found.
          </p>
        )}
      </aside>
    </div>
  );
}

type TransactionDetailContentProps = {
  data: Transaction;
  errorMessage?: string;
  canRun: boolean;
  canReconcile: boolean;
  canSimulate: boolean;
  isRunning: boolean;
  isReconciling: boolean;
  isSimulating: boolean;
  onRun: () => void;
  onReconcile: () => void;
  onSimulate: (status: 'success' | 'failed') => void;
};

function TransactionDetailContent({
  data,
  errorMessage,
  canRun,
  canReconcile,
  canSimulate,
  isRunning,
  isReconciling,
  isSimulating,
  onRun,
  onReconcile,
  onSimulate,
}: TransactionDetailContentProps) {
  return (
    <div className="flex flex-1 flex-col px-5 py-6">
      <div className="border-b border-[#edf0f3] pb-6 text-center">
        <p className="m-0 text-xs text-[#89939d]">{formatType(data.type)}</p>
        <p className="mb-0 mt-2 text-[30px] font-semibold tracking-[-.04em] text-[#202b36]">
          {formatMinorUnits(data.amountMinor, data.currency)}
        </p>
        <StatusBadge status={data.status} />
      </div>

      <dl className="m-0 grid gap-0 py-2 text-sm">
        <DetailRow label="Transaction reference" value={data.reference} mono />
        {data.details.provider && <DetailRow label="Provider" value={data.details.provider} />}
        {data.details.simulated && (
          <DetailRow label="Transaction type" value="DEMO — simulated, not real money movement" />
        )}
        <DetailRow label="Date and time" value={formatDate(data.createdAt)} />
        {data.details.beneficiary && (
          <>
            <DetailRow label="Beneficiary" value={data.details.beneficiary.name} />
            <DetailRow label="Bank" value={data.details.beneficiary.bankName} />
            <DetailRow
              label="Account"
              value={`•••• ${data.details.beneficiary.accountNumberLast4}`}
            />
          </>
        )}
        {data.details.destinationName && (
          <DetailRow label="Destination" value={data.details.destinationName} />
        )}
        {data.details.salaryReference && (
          <DetailRow label="Salary reference" value={data.details.salaryReference} mono />
        )}
      </dl>

      {data.details.allocations && data.details.allocations.length > 0 && (
        <section className="border-t border-[#edf0f3] py-5">
          <h3 className="mb-3 mt-0 text-xs font-semibold uppercase tracking-[.05em] text-[#89939d]">
            Allocation breakdown
          </h3>
          <ul className="m-0 grid list-none gap-2 p-0">
            {data.details.allocations.map((allocation) => (
              <li
                className="flex items-start justify-between gap-3 rounded-lg bg-[#f8fafb] p-3"
                key={allocation.id}
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-[#26323d]">
                    {allocation.destinationName}
                  </span>
                  <span className="mt-1 block text-xs text-[#89939d]">
                    {formatStatus(allocation.status)}
                  </span>
                </span>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-[#26323d]">
                  {formatMinorUnits(allocation.allocatedMinor, data.currency)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.details.requiresReconciliation === true && (
        <p className="rounded-lg bg-[#fff7e5] p-3 text-xs leading-5 text-[#775a1b]" role="status">
          Transfer status is awaiting provider confirmation. Checking status will reconcile this
          transfer without starting a new one.
        </p>
      )}

      {errorMessage && (
        <p className="text-xs text-red-700" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="mt-auto grid gap-2 border-t border-[#edf0f3] pt-5">
        {canRun && (
          <Button
            className="min-h-10 rounded-lg bg-[#28a8f2] text-sm"
            disabled={isRunning}
            onClick={onRun}
            type="button"
          >
            {isRunning ? 'Processing…' : 'Run allocation now'}
          </Button>
        )}
        {canReconcile && (
          <Button
            className="min-h-10 rounded-lg bg-[#28a8f2] text-sm"
            disabled={isReconciling}
            onClick={onReconcile}
            type="button"
          >
            {isReconciling ? 'Checking…' : 'Check transfer status'}
          </Button>
        )}
        {canSimulate && (
          <div className="grid gap-2 rounded-lg border border-[#cfe8f8] bg-[#f5fbff] p-3">
            <p className="m-0 text-xs leading-5 text-[#53606d]">
              Demo transfer only. Choose a simulated provider outcome; the normal ledger
              reconciliation will run.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                className="min-h-10 bg-[#28a86b] text-sm hover:bg-[#218b58]"
                disabled={isSimulating}
                onClick={() => onSimulate('success')}
                type="button"
              >
                Simulate success
              </Button>
              <Button
                className="min-h-10 bg-[#d45a4d] text-sm hover:bg-[#b9473b]"
                disabled={isSimulating}
                onClick={() => onSimulate('failed')}
                type="button"
              >
                Simulate failure
              </Button>
            </div>
          </div>
        )}
        <Link
          className="text-center text-xs font-medium text-[#1686c9] no-underline hover:underline"
          href={`/transactions/${data.id}`}
        >
          Open full transaction record
        </Link>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#f0f2f5] py-3">
      <dt className="shrink-0 text-xs text-[#89939d]">{label}</dt>
      <dd
        className={`m-0 min-w-0 text-right text-xs font-medium text-[#53606d] ${mono ? 'break-all font-mono' : ''}`}
      >
        {value}
      </dd>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const normalized = status.toUpperCase();
  const style = ['CONFIRMED', 'COMPLETED', 'SUCCEEDED'].includes(normalized)
    ? 'bg-[#e8f7ef] text-[#238457]'
    : ['FAILED', 'REVERSED', 'CANCELLED'].includes(normalized)
      ? 'bg-[#fff0ee] text-[#b3493e]'
      : 'bg-[#fff7e5] text-[#9b6b0c]';
  return (
    <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium ${style}`}>
      {formatStatus(status)}
    </span>
  );
}

function formatType(type: string) {
  return (
    (
      {
        SALARY_RECEIPT: 'Salary receipt',
        WALLET_ALLOCATION: 'Wallet allocation',
        BENEFICIARY_TRANSFER: 'Beneficiary transfer',
      } as Record<string, string>
    )[type] ?? type.replaceAll('_', ' ')
  );
}

function formatStatus(status: string) {
  return status
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}
