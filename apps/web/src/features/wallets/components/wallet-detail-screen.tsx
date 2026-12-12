'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  WalletCards,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';
import { formatMinorUnits } from '@/lib/format-money';
import { useWalletDetail } from '../hooks/use-wallets';
import type { Wallet } from '../types';

export function WalletDetailScreen() {
  return (
    <Suspense fallback={<WalletDetailLoading />}>
      <WalletDetail />
    </Suspense>
  );
}

function WalletDetail() {
  const { id } = useParams<{ id: string }>();
  const [page, setPage] = useState(1);
  const { wallet, activity } = useWalletDetail(id, page);
  const data = wallet.data;

  return (
    <main className="min-h-screen bg-[#f4f7fa] text-[#18212b]">
      <WalletDetailNavigation />
      <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-7 lg:px-9">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px] text-[#89939d]">
          <Link className="text-[#4e5b68] no-underline hover:text-[#1686c9]" href="/dashboard">
            Dashboard
          </Link>
          <span aria-hidden="true">/</span>
          <Link className="text-[#4e5b68] no-underline hover:text-[#1686c9]" href="/wallets">
            Destinations
          </Link>
          {data && (
            <>
              <span aria-hidden="true">/</span>
              <span>{data.name}</span>
            </>
          )}
        </div>

        {wallet.isLoading ? (
          <WalletDetailLoading />
        ) : wallet.error ? (
          <p
            className="rounded-xl border border-[#e7ebef] bg-white p-5 text-sm text-red-700"
            role="alert"
          >
            {wallet.error.message}
          </p>
        ) : data ? (
          <>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-xs font-medium text-[#1686c9]">Wallet details</p>
                <h1 className="m-0 font-arimo text-[25px] font-normal tracking-[-.025em] sm:text-[30px]">
                  {data.name}
                </h1>
              </div>
              <Link
                className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#e1e7ec] bg-white px-3 text-xs font-medium text-[#53606d] no-underline hover:bg-[#f8fafb]"
                href="/wallets"
              >
                All destinations
                <ArrowRight aria-hidden="true" size={14} />
              </Link>
            </div>

            <div className="grid items-start gap-4 lg:grid-cols-[minmax(260px,.82fr)_minmax(0,1.8fr)]">
              <WalletSummary wallet={data} />
              <WalletActivityPanel
                isLoading={activity.isLoading}
                error={activity.error?.message}
                entries={activity.data?.items ?? []}
                page={page}
                isFetching={activity.isFetching}
                hasMore={activity.data?.hasMore ?? false}
                total={activity.data?.total ?? 0}
                onPageChange={setPage}
              />
            </div>
          </>
        ) : (
          <p className="rounded-xl border border-[#e7ebef] bg-white p-5 text-sm text-[#74808c]">
            Wallet not found.
          </p>
        )}
      </div>
    </main>
  );
}

function WalletDetailNavigation() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e7ebef] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between px-4 sm:px-7 lg:px-9">
        <BrandLogoLink href="/dashboard" />
        <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 md:flex">
          <Link
            className="border-b-2 border-transparent px-3 py-5 text-[13px] text-[#7d8792] no-underline"
            href="/dashboard"
          >
            Dashboard
          </Link>
          <Link
            className="border-b-2 border-transparent px-3 py-5 text-[13px] text-[#7d8792] no-underline"
            href="/transactions"
          >
            Transactions
          </Link>
          <Link
            aria-current="page"
            className="border-b-2 border-[#28a8f2] px-3 py-5 text-[13px] font-semibold text-[#18212b] no-underline"
            href="/wallets"
          >
            My Wallet
          </Link>
          <Link
            className="border-b-2 border-transparent px-3 py-5 text-[13px] text-[#7d8792] no-underline"
            href="/split-rules"
          >
            Split Rules
          </Link>
        </nav>
        <span className="grid size-8 place-items-center rounded-full bg-[#eaf6fd] text-[11px] font-semibold text-[#1686c9]">
          P
        </span>
      </div>
      <nav
        aria-label="Mobile navigation"
        className="flex gap-1 overflow-x-auto border-t border-[#f0f2f5] px-3 md:hidden"
      >
        <Link
          className="whitespace-nowrap px-3 py-3 text-xs text-[#66727e] no-underline"
          href="/dashboard"
        >
          Dashboard
        </Link>
        <Link
          className="whitespace-nowrap px-3 py-3 text-xs text-[#66727e] no-underline"
          href="/transactions"
        >
          Transactions
        </Link>
        <Link
          aria-current="page"
          className="whitespace-nowrap px-3 py-3 text-xs font-semibold text-[#1686c9] no-underline"
          href="/wallets"
        >
          My Wallet
        </Link>
        <Link
          className="whitespace-nowrap px-3 py-3 text-xs text-[#66727e] no-underline"
          href="/split-rules"
        >
          Split Rules
        </Link>
      </nav>
    </header>
  );
}

function WalletSummary({ wallet }: { wallet: Wallet }) {
  const balance = BigInt(wallet.balanceMinor);
  const target = wallet.targetMinor ? BigInt(wallet.targetMinor) : null;
  const progress =
    target && target > 0n && balance > 0n
      ? Number((balance * 100n) / target > 100n ? 100n : (balance * 100n) / target)
      : 0;
  const remaining = target && target > balance ? (target - balance).toString() : '0';

  return (
    <section className="rounded-xl border border-[#e7ebef] bg-white p-4 shadow-[0_2px_10px_rgba(22,35,49,.03)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-[#eaf6fd] text-[#1686c9]">
            <WalletCards aria-hidden="true" size={18} />
          </span>
          <span>
            <span className="block text-sm font-semibold text-[#26323d]">{wallet.name}</span>
            <span className="mt-1 block text-[11px] text-[#89939d]">{wallet.category}</span>
          </span>
        </div>
      </div>
      {wallet.description && (
        <p className="mb-0 mt-4 text-xs leading-5 text-[#74808c]">{wallet.description}</p>
      )}

      <div className="mt-5 border-t border-[#edf0f3] pt-4">
        <p className="m-0 text-xs text-[#89939d]">Wallet balance</p>
        <p className="mb-0 mt-1 text-[25px] font-semibold tracking-[-.035em] tabular-nums text-[#26323d]">
          {formatMinorUnits(wallet.balanceMinor, wallet.currency)}
        </p>
        <p className="mb-0 mt-1 text-[10px] text-[#89939d]">Calculated from your ledger entries</p>
      </div>

      <div className="mt-5 rounded-lg bg-[#f8fafb] p-3.5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-[#53606d]">Target amount</span>
          <span className="text-xs font-semibold tabular-nums text-[#26323d]">
            {target ? formatMinorUnits(target.toString(), wallet.currency) : 'Not set'}
          </span>
        </div>
        {target && (
          <>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e4e9ed]">
              <span
                className="block h-full rounded-full bg-[#28a8f2]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between gap-3 text-[10px] text-[#89939d]">
              <span>{progress}% reached</span>
              <span>{formatMinorUnits(remaining, wallet.currency)} remaining</span>
            </div>
          </>
        )}
      </div>
      <p className="mb-0 mt-4 text-[10px] leading-4 text-[#89939d]">
        Targets are informational. Your Wallet balance remains available according to existing
        account rules.
      </p>
    </section>
  );
}

function WalletActivityPanel({
  isLoading,
  error,
  entries,
  page,
  isFetching,
  hasMore,
  total,
  onPageChange,
}: {
  isLoading: boolean;
  error?: string;
  entries: NonNullable<ReturnType<typeof useWalletDetail>['activity']['data']>['items'];
  page: number;
  isFetching: boolean;
  hasMore: boolean;
  total: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#e7ebef] bg-white shadow-[0_2px_10px_rgba(22,35,49,.03)]">
      <div className="border-b border-[#edf0f3] px-4 py-4 sm:px-5">
        <h2 className="m-0 text-sm font-semibold text-[#26323d]">Wallet activity</h2>
        <p className="mb-0 mt-1 text-xs text-[#89939d]">
          Latest ledger entries for this Wallet{total > 0 ? ` · ${total} total` : ''}
        </p>
      </div>
      {isLoading ? (
        <p className="m-0 px-5 py-10 text-center text-sm text-[#74808c]" role="status">
          Loading Wallet activity…
        </p>
      ) : error ? (
        <p className="m-0 px-5 py-10 text-center text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : entries.length ? (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead className="bg-[#f8fafb] text-[10px] font-semibold uppercase tracking-[.05em] text-[#89939d]">
                <tr>
                  <th className="px-4 py-3 sm:px-5">Activity</th>
                  <th className="px-4 py-3">Reference</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf0f3]">
                {entries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="px-4 py-3.5 sm:px-5">
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`grid size-7 shrink-0 place-items-center rounded-full ${entry.direction === 'CREDIT' ? 'bg-[#e8f7ef] text-[#238457]' : 'bg-[#fff0ee] text-[#b3493e]'}`}
                        >
                          {entry.direction === 'CREDIT' ? (
                            <ArrowDownLeft aria-hidden="true" size={14} />
                          ) : (
                            <ArrowUpRight aria-hidden="true" size={14} />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-medium text-[#26323d]">
                            {entry.description}
                          </span>
                          {entry.status && (
                            <span className="mt-1 block text-[10px] text-[#89939d]">
                              {formatStatus(entry.status)}
                            </span>
                          )}
                        </span>
                      </span>
                    </td>
                    <td
                      className="max-w-[170px] truncate px-4 py-3.5 font-mono text-[10px] text-[#64717d]"
                      title={entry.reference}
                    >
                      {entry.reference}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-[10px] text-[#74808c]">
                      {formatDate(entry.createdAt)}
                    </td>
                    <td
                      className={`whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold tabular-nums ${entry.direction === 'CREDIT' ? 'text-[#238457]' : 'text-[#b3493e]'}`}
                    >
                      {entry.direction === 'CREDIT' ? '+' : '−'}
                      {formatMinorUnits(entry.amountMinor, entry.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-[#edf0f3] px-4 py-3 sm:px-5">
            <span className="text-[11px] text-[#89939d]">Page {page}</span>
            <div className="flex gap-2">
              <Button
                className="min-h-8 gap-1 rounded-lg border-[#e1e7ec] px-2.5 text-[11px]"
                disabled={page === 1 || isFetching}
                onClick={() => onPageChange(page - 1)}
                type="button"
                variant="secondary"
              >
                <ChevronLeft aria-hidden="true" size={13} />
                Previous
              </Button>
              <Button
                className="min-h-8 gap-1 rounded-lg border-[#e1e7ec] px-2.5 text-[11px]"
                disabled={!hasMore || isFetching}
                onClick={() => onPageChange(page + 1)}
                type="button"
                variant="secondary"
              >
                Next
                <ChevronRight aria-hidden="true" size={13} />
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className="px-5 py-12 text-center">
          <p className="m-0 text-sm font-medium text-[#53606d]">No Wallet activity yet</p>
          <p className="mb-0 mt-1 text-xs text-[#89939d]">
            Ledger entries will appear here when this Wallet receives an allocation.
          </p>
        </div>
      )}
    </section>
  );
}

function WalletDetailLoading() {
  return (
    <div
      className="mx-auto grid min-h-[280px] max-w-[1440px] animate-pulse gap-4 px-4 py-10 sm:px-7 lg:grid-cols-[.8fr_1.8fr] lg:px-9"
      role="status"
    >
      <span className="rounded-xl bg-[#e9eef2]" />
      <span className="min-h-[250px] rounded-xl bg-[#e9eef2]" />
    </div>
  );
}

function formatStatus(value: string) {
  return value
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
