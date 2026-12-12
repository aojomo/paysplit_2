'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { useParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';
import { formatMinorUnits } from '@/lib/format-money';
import { useTransactionDetails } from '../hooks/use-transaction-details';

/** Displays the API's persisted details and offers only status-appropriate follow-up actions. */
export function TransactionDetailScreen() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-screen w-full max-w-[1280px] flex-col px-5 sm:px-8">
          <p className="text-muted" role="status">
            Loading transaction…
          </p>
        </main>
      }
    >
      <TransactionDetail />
    </Suspense>
  );
}

function TransactionDetail() {
  const { id } = useParams<{ id: string }>();
  const { transaction, run, reconcile } = useTransactionDetails(id);
  const data = transaction.data;
  const allocations = data?.details.allocations ?? [];
  const canRun = data?.type === 'SALARY_RECEIPT' && data.details.executionStatus === 'BLOCKED';
  const canReconcile =
    data?.type === 'BENEFICIARY_TRANSFER' && Boolean(data.details.requiresReconciliation);
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1280px] flex-col px-5 sm:px-8">
      <header className="flex min-h-[82px] items-center justify-between border-b border-border">
        <BrandLogoLink href="/dashboard" />
        <Link
          className="inline-flex min-h-[38px] items-center rounded-[7px] border border-border bg-transparent px-3 text-foreground no-underline"
          href="/transactions"
        >
          History
        </Link>
      </header>
      <section className="py-[54px] [&_h1]:text-[2.8rem] [&_h2]:text-[1.3rem]">
        <p className="text-[.8rem] font-bold uppercase tracking-[.12em] text-accent">
          Financial record
        </p>
        <h1 className="my-[18px] max-w-[680px] text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04] tracking-[-.05em]">
          Transaction details
        </h1>
        {transaction.isLoading ? (
          <p className="text-muted" role="status">
            Loading transaction…
          </p>
        ) : transaction.error ? (
          <p role="alert" className="text-[.9rem] text-danger">
            {transaction.error.message}
          </p>
        ) : data ? (
          <div className="my-7 rounded-[10px] border border-border bg-surface px-5 py-[18px] leading-[1.6] text-muted [&>strong]:block [&>strong]:text-foreground [&>p:last-child]:mb-0">
            <strong>{data.type.replaceAll('_', ' ')}</strong>
            <p>
              {formatMinorUnits(data.amountMinor, data.currency)} ·{' '}
              {data.status.replaceAll('_', ' ')}
            </p>
            <p>Reference: {data.reference}</p>
            <p>Recorded: {new Date(data.createdAt).toLocaleString()}</p>
            {typeof data.details.beneficiaryName === 'string' && (
              <p>Beneficiary: {data.details.beneficiaryName}</p>
            )}
            {typeof data.details.destinationName === 'string' && (
              <p>Destination: {data.details.destinationName}</p>
            )}
            {typeof data.details.salaryReference === 'string' && (
              <p>Salary reference: {data.details.salaryReference}</p>
            )}
            {data.details.requiresReconciliation === true && (
              <p role="status">
                The provider outcome is not yet confirmed. Reconciliation checks the existing
                transfer; it does not start a new one.
              </p>
            )}
            {allocations.length > 0 && (
              <>
                <h2 className="text-[1.3rem]">Allocation breakdown</h2>
                <ul className="grid list-none gap-[10px] p-0 [&>li]:flex [&>li]:items-center [&>li]:justify-between [&>li]:gap-4 [&>li]:rounded-[9px] [&>li]:border [&>li]:border-border [&>li]:bg-surface [&>li]:px-[18px] [&>li]:py-4 [&>li_span]:text-[.9rem] [&>li_span]:text-muted max-[600px]:[&>li]:items-start max-[600px]:[&>li]:flex-col max-[600px]:[&>li]:gap-1">
                  {allocations.map((item) => (
                    <li
                      className="flex items-center justify-between gap-4 rounded-[9px] border border-border bg-surface px-[18px] py-4 max-[600px]:items-start max-[600px]:flex-col max-[600px]:gap-1"
                      key={item.id}
                    >
                      <strong>{item.destinationName}</strong>
                      <span>
                        {formatMinorUnits(item.allocatedMinor, data.currency)} ·{' '}
                        {item.status.replaceAll('_', ' ')}
                      </span>
                      {item.reason && <span>{item.reason.replaceAll('_', ' ')}</span>}
                      {item.transferStatus && (
                        <span>Transfer: {item.transferStatus.replaceAll('_', ' ')}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {canRun && (
              <Button disabled={run.isPending} onClick={() => run.mutate()}>
                {run.isPending ? 'Processing…' : 'Run allocation now'}
              </Button>
            )}
            {canReconcile && (
              <Button disabled={reconcile.isPending} onClick={() => reconcile.mutate()}>
                {reconcile.isPending ? 'Checking…' : 'Check transfer status'}
              </Button>
            )}
            {(run.error || reconcile.error) && (
              <p role="alert" className="text-[.9rem] text-danger">
                {(run.error || reconcile.error)?.message}
              </p>
            )}
          </div>
        ) : (
          <p className="text-muted">Transaction not found.</p>
        )}
      </section>
    </main>
  );
}
