'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Search,
  WalletCards,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';
import { formatMinorUnits } from '@/lib/format-money';
import { useTransactions } from '../hooks/use-transactions';
import { TransactionDetailDrawer } from './transaction-detail-drawer';

const transactionTypes = [
  { value: '', label: 'All activity' },
  { value: 'SALARY_RECEIPT', label: 'Salary receipts' },
  { value: 'WALLET_ALLOCATION', label: 'Wallet allocations' },
  { value: 'BENEFICIARY_TRANSFER', label: 'Beneficiary transfers' },
] as const;

const transactionStatuses = [
  'PENDING',
  'PROCESSING',
  'CONFIRMED',
  'COMPLETED',
  'PARTIALLY_COMPLETED',
  'FAILED',
  'REQUIRES_RECONCILIATION',
  'SUCCEEDED',
  'SKIPPED',
  'REVERSED',
  'CANCELLED',
] as const;

/** Shows authenticated, persisted transaction history and supported API filters. */
export function TransactionHistory() {
  const [page, setPage] = useState(1);
  const [type, setType] = useState('');
  const [status, setStatus] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const history = useTransactions(page, type, status, search);
  const items = history.data?.items ?? [];

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const updateFilter = (setter: (value: string) => void, value: string) => {
    setPage(1);
    setter(value);
  };

  return (
    <main className="min-h-screen bg-[#f4f7fa] text-[#18212b]">
      <header className="sticky top-0 z-30 border-b border-[#e7ebef] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-7 lg:px-9">
          <BrandLogoLink href="/dashboard" />
          <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 sm:flex">
            <Link
              className="hidden h-full items-center border-b-2 border-transparent px-3 text-[13px] font-medium text-[#7d8792] no-underline hover:text-[#18212b] sm:flex"
              href="/dashboard"
            >
              Dashboard
            </Link>
            <Link
              aria-current="page"
              className="flex h-full items-center border-b-2 border-[#28a8f2] px-3 text-[13px] font-semibold text-[#18212b] no-underline"
              href="/transactions"
            >
              Transactions
            </Link>
            <Link
              className="hidden h-full items-center border-b-2 border-transparent px-3 text-[13px] font-medium text-[#7d8792] no-underline hover:text-[#18212b] sm:flex"
              href="/wallets"
            >
              My Wallet
            </Link>
            <Link
              className="hidden h-full items-center border-b-2 border-transparent px-3 text-[13px] font-medium text-[#7d8792] no-underline hover:text-[#18212b] sm:flex"
              href="/split-rules"
            >
              Split Rules
            </Link>
          </nav>
          <span className="hidden text-xs text-[#89939d] md:inline">Account activity</span>
        </div>
        <nav
          aria-label="Mobile navigation"
          className="flex gap-1 overflow-x-auto border-t border-[#f0f2f5] px-3 sm:hidden"
        >
          <Link
            className="whitespace-nowrap px-3 py-3 text-xs text-[#66727e] no-underline"
            href="/dashboard"
          >
            Dashboard
          </Link>
          <Link
            aria-current="page"
            className="whitespace-nowrap px-3 py-3 text-xs font-semibold text-[#1686c9] no-underline"
            href="/transactions"
          >
            Transactions
          </Link>
          <Link
            className="whitespace-nowrap px-3 py-3 text-xs text-[#66727e] no-underline"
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

      <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-7 lg:px-9">
        <div className="mb-4 flex items-center gap-2 text-[11px] text-[#89939d]">
          <Link className="text-[#4e5b68] no-underline hover:text-[#1686c9]" href="/dashboard">
            Dashboard
          </Link>
          <span aria-hidden="true">/</span>
          <span>Transactions</span>
        </div>

        <section className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-xs font-medium text-[#1686c9]">Your account activity</p>
            <h1 className="m-0 font-arimo text-[25px] font-normal tracking-[-.025em] sm:text-[30px]">
              Transactions
            </h1>
            <p className="mb-0 mt-1 text-sm text-[#74808c]">
              Salary receipts, Wallet allocations and Beneficiary transfers.
            </p>
          </div>
        </section>

        <section
          aria-label="Transaction history"
          className="overflow-hidden rounded-xl border border-[#e7ebef] bg-white shadow-[0_2px_10px_rgba(22,35,49,.03)]"
        >
          <div className="flex flex-col gap-4 border-b border-[#edf0f3] px-4 py-4 lg:flex-row lg:items-center lg:justify-between sm:px-5">
            <div>
              <h2 className="m-0 text-sm font-semibold text-[#26323d]">
                Transaction &amp; Salary Activity
              </h2>
              <p className="mb-0 mt-1 text-xs text-[#89939d]">Your recorded financial activity</p>
            </div>
            <form
              aria-label="Transaction filters"
              className="grid gap-2 sm:grid-cols-[minmax(170px,1fr)_minmax(145px,.8fr)_minmax(200px,1.2fr)_auto]"
              onSubmit={submitSearch}
            >
              <label className="sr-only" htmlFor="transaction-type">
                Activity type
              </label>
              <select
                className="h-10 rounded-lg border border-[#e1e7ec] bg-white px-3 text-xs text-[#53606d] outline-none transition focus:border-[#28a8f2] focus:ring-2 focus:ring-[#28a8f2]/15"
                id="transaction-type"
                onChange={(event) => updateFilter(setType, event.target.value)}
                value={type}
              >
                {transactionTypes.map((option) => (
                  <option key={option.value || 'all'} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <label className="sr-only" htmlFor="transaction-status">
                Status
              </label>
              <select
                className="h-10 rounded-lg border border-[#e1e7ec] bg-white px-3 text-xs text-[#53606d] outline-none transition focus:border-[#28a8f2] focus:ring-2 focus:ring-[#28a8f2]/15"
                id="transaction-status"
                onChange={(event) => updateFilter(setStatus, event.target.value)}
                value={status}
              >
                <option value="">All statuses</option>
                {transactionStatuses.map((value) => (
                  <option key={value} value={value}>
                    {formatStatus(value)}
                  </option>
                ))}
              </select>
              <label className="sr-only" htmlFor="transaction-search">
                Search reference or destination
              </label>
              <span className="relative">
                <Search
                  aria-hidden="true"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#98a2ad]"
                  size={15}
                />
                <Input
                  className="h-10 min-h-10 rounded-lg border-[#e1e7ec] pl-9 text-xs focus:border-[#28a8f2] focus:ring-2 focus:ring-[#28a8f2]/15"
                  id="transaction-search"
                  maxLength={100}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Reference or destination"
                  value={searchInput}
                />
              </span>
              <Button
                className="min-h-10 rounded-lg bg-[#28a8f2] px-4 text-xs font-semibold hover:bg-[#168fd7]"
                type="submit"
              >
                Search
              </Button>
            </form>
          </div>
          {history.data && (
            <div className="border-b border-[#edf0f3] px-4 py-2 text-[11px] text-[#89939d] sm:px-5">
              {history.data.total} records
            </div>
          )}

          {history.isLoading ? (
            <p className="m-0 px-5 py-12 text-center text-sm text-[#74808c]" role="status">
              Loading transactions…
            </p>
          ) : history.error ? (
            <div className="px-5 py-10 text-center">
              <p className="m-0 text-sm text-red-700" role="alert">
                {history.error.message}
              </p>
            </div>
          ) : items.length ? (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead className="bg-[#f8fafb] text-[11px] font-semibold uppercase tracking-[.055em] text-[#89939d]">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Activity</th>
                      <th className="px-5 py-3 font-semibold">Reference</th>
                      <th className="px-5 py-3 font-semibold">Date</th>
                      <th className="px-5 py-3 font-semibold">Status</th>
                      <th className="px-5 py-3 text-right font-semibold">Amount</th>
                      <th className="px-5 py-3">
                        <span className="sr-only">Details</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf0f3]">
                    {items.map((item) => (
                      <tr
                        className="transition-colors hover:bg-[#fbfcfd]"
                        key={`${item.type}-${item.id}`}
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <ActivityIcon type={item.type} />
                            <div>
                              <p className="m-0 text-sm font-medium text-[#26323d]">
                                {formatType(item.type)}
                                {item.details.simulated && (
                                  <span className="ml-2 rounded-full bg-[#fff2d3] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#8b6517]">
                                    Demo
                                  </span>
                                )}
                              </p>
                              <p className="m-0 mt-1 max-w-[200px] truncate text-xs text-[#89939d]">
                                {getDestination(item)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td
                          className="max-w-[210px] truncate px-5 py-4 font-mono text-xs text-[#64717d]"
                          title={item.reference}
                        >
                          {item.reference}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-xs text-[#74808c]">
                          {formatDate(item.createdAt)}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={item.status} />
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-right text-sm font-semibold tabular-nums text-[#26323d]">
                          {formatMinorUnits(item.amountMinor, item.currency)}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            aria-label={`View ${formatType(item.type).toLowerCase()} details`}
                            className="text-xs font-semibold text-[#1686c9] hover:underline"
                            onClick={() => setSelectedId(item.id)}
                            type="button"
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="m-0 grid list-none divide-y divide-[#edf0f3] p-0 md:hidden">
                {items.map((item) => (
                  <li className="flex flex-col gap-3 px-4 py-4" key={`${item.type}-${item.id}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <ActivityIcon type={item.type} />
                        <div className="min-w-0">
                          <p className="m-0 truncate text-sm font-medium text-[#26323d]">
                            {formatType(item.type)}
                            {item.details.simulated && (
                              <span className="ml-2 rounded-full bg-[#fff2d3] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#8b6517]">
                                Demo
                              </span>
                            )}
                          </p>
                          <p className="m-0 mt-1 truncate text-xs text-[#89939d]">
                            {getDestination(item)}
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={item.status} />
                    </div>
                    <div className="flex items-end justify-between gap-3 pl-11">
                      <div className="min-w-0">
                        <p className="m-0 text-sm font-semibold tabular-nums text-[#26323d]">
                          {formatMinorUnits(item.amountMinor, item.currency)}
                        </p>
                        <p className="m-0 mt-1 truncate font-mono text-[11px] text-[#89939d]">
                          {item.reference}
                        </p>
                        <p className="m-0 mt-1 text-[11px] text-[#89939d]">
                          {formatDate(item.createdAt)}
                        </p>
                      </div>
                      <button
                        className="shrink-0 text-xs font-semibold text-[#1686c9]"
                        onClick={() => setSelectedId(item.id)}
                        type="button"
                      >
                        Details
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-[#edf0f3] px-4 py-3 sm:px-5">
                <span className="text-xs text-[#74808c]">Page {page}</span>
                <div className="flex gap-2">
                  <Button
                    className="min-h-9 gap-1 rounded-lg border-[#e1e7ec] px-3 text-xs"
                    disabled={page === 1 || history.isFetching}
                    onClick={() => setPage((current) => current - 1)}
                    type="button"
                    variant="secondary"
                  >
                    <ChevronLeft aria-hidden="true" size={14} />
                    Previous
                  </Button>
                  <Button
                    className="min-h-9 gap-1 rounded-lg border-[#e1e7ec] px-3 text-xs"
                    disabled={!history.data?.hasMore || history.isFetching}
                    onClick={() => setPage((current) => current + 1)}
                    type="button"
                    variant="secondary"
                  >
                    Next
                    <ChevronRight aria-hidden="true" size={14} />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="px-5 py-14 text-center">
              <span className="mx-auto mb-3 grid size-11 place-items-center rounded-full bg-[#eaf6fd] text-[#1686c9]">
                <WalletCards aria-hidden="true" size={20} />
              </span>
              <h3 className="m-0 text-sm font-semibold text-[#26323d]">No transactions found</h3>
              <p className="mb-0 mt-1 text-xs text-[#89939d]">
                Confirmed salary receipts and recorded allocations will appear here.
              </p>
            </div>
          )}
        </section>
      </div>
      {selectedId && (
        <TransactionDetailDrawer id={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </main>
  );
}

function ActivityIcon({ type }: { type: string }) {
  const isIncoming = type === 'SALARY_RECEIPT';
  return (
    <span
      className={`grid size-9 shrink-0 place-items-center rounded-full ${isIncoming ? 'bg-[#e8f7ef] text-[#238457]' : 'bg-[#eaf6fd] text-[#1686c9]'}`}
    >
      {isIncoming ? (
        <ArrowDownLeft aria-hidden="true" size={17} />
      ) : (
        <ArrowUpRight aria-hidden="true" size={17} />
      )}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const normalized = status.toUpperCase();
  const color = ['CONFIRMED', 'COMPLETED', 'SUCCEEDED'].includes(normalized)
    ? 'bg-[#e8f7ef] text-[#238457]'
    : ['FAILED', 'REVERSED', 'CANCELLED'].includes(normalized)
      ? 'bg-[#fff0ee] text-[#b3493e]'
      : 'bg-[#fff7e5] text-[#9b6b0c]';
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${color}`}
    >
      {formatStatus(status)}
    </span>
  );
}

function formatType(type: string) {
  return (
    (
      {
        SALARY_RECEIPT: 'Salary received',
        WALLET_ALLOCATION: 'Wallet allocation',
        BENEFICIARY_TRANSFER: 'Beneficiary transfer',
      } as Record<string, string>
    )[type] ?? type.replaceAll('_', ' ').toLowerCase()
  );
}

function formatStatus(status: string) {
  return status
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getDestination(item: {
  type: string;
  details: { destinationName?: string; beneficiaryName?: string };
}) {
  if (item.type === 'SALARY_RECEIPT') return 'Salary account';
  return item.details.destinationName ?? item.details.beneficiaryName ?? 'PaySplit activity';
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Date unavailable'
    : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}
