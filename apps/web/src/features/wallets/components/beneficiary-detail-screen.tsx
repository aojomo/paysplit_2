'use client';

import Link from 'next/link';
import { Suspense } from 'react';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { ArrowDownLeft, ArrowRight, ChevronLeft, ChevronRight, WalletCards } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

import { Button } from '@/components/ui/button';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';
import { formatMinorUnits } from '@/lib/format-money';
import { listBeneficiaries } from '@/features/beneficiaries/services/beneficiaries.service';
import { listTransactions } from '@/features/transactions/services/transactions.service';
import type { TransactionPageData } from '@/features/transactions/types';
import type { Beneficiary } from '../types';

export function BeneficiaryDetailScreen() {
  return (
    <Suspense fallback={<BeneficiaryDetailLoading />}>
      <BeneficiaryDetail />
    </Suspense>
  );
}

function BeneficiaryDetail() {
  const { id } = useParams<{ id: string }>();
  const [page, setPage] = useState(1);
  const beneficiaries = useQuery({ queryKey: ['beneficiaries'], queryFn: listBeneficiaries });
  const beneficiary = beneficiaries.data?.find((item) => item.id === id);
  const transfers = useQuery({
    queryKey: ['beneficiary-transfers', id, page],
    queryFn: () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: '20',
        type: 'BENEFICIARY_TRANSFER',
        search: id,
      });
      return listTransactions(params);
    },
    enabled: Boolean(beneficiary),
  });
  const history =
    (transfers.data as TransactionPageData | undefined)?.items.filter(
      (transaction) => transaction.details.beneficiaryId === id,
    ) ?? [];

  return (
    <main className="min-h-screen bg-[#f4f7fa] text-[#18212b]">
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
              href="/wallets?tab=beneficiaries"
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
          <Link
            className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-[#e1e7ec] bg-white px-3 text-xs font-medium text-[#53606d] no-underline"
            href="/wallets?tab=beneficiaries"
          >
            Beneficiaries
            <ArrowRight aria-hidden="true" size={13} />
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-7 lg:px-9">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px] text-[#89939d]">
          <Link className="text-[#4e5b68] no-underline hover:text-[#1686c9]" href="/dashboard">
            Dashboard
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            className="text-[#4e5b68] no-underline hover:text-[#1686c9]"
            href="/wallets?tab=beneficiaries"
          >
            Destinations
          </Link>
          <span aria-hidden="true">/</span>
          <span>{beneficiary?.name ?? 'Beneficiary details'}</span>
        </div>

        {beneficiaries.isLoading ? (
          <BeneficiaryDetailLoading />
        ) : beneficiaries.error ? (
          <p
            className="rounded-xl border border-[#e7ebef] bg-white p-5 text-sm text-red-700"
            role="alert"
          >
            {beneficiaries.error.message}
          </p>
        ) : !beneficiary ? (
          <p className="rounded-xl border border-[#e7ebef] bg-white p-5 text-sm text-[#74808c]">
            Beneficiary not found.
          </p>
        ) : (
          <>
            <div className="mb-5">
              <p className="mb-1 text-xs font-medium text-[#1686c9]">Beneficiary details</p>
              <h1 className="m-0 font-arimo text-[25px] font-normal tracking-[-.025em] sm:text-[30px]">
                {beneficiary.name}
              </h1>
            </div>
            <div className="grid items-start gap-4 lg:grid-cols-[minmax(260px,.82fr)_minmax(0,1.8fr)]">
              <BeneficiarySummary beneficiary={beneficiary} />
              <TransferHistory
                isLoading={transfers.isLoading}
                error={transfers.error?.message}
                items={history}
                page={page}
                isFetching={transfers.isFetching}
                hasMore={transfers.data?.hasMore ?? false}
                total={transfers.data?.total ?? 0}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </div>
    </main>
  );
}

function BeneficiarySummary({ beneficiary }: { beneficiary: Beneficiary }) {
  return (
    <section className="rounded-xl border border-[#e7ebef] bg-white p-4 shadow-[0_2px_10px_rgba(22,35,49,.03)] sm:p-5">
      <div className="flex items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-lg bg-[#eaf6fd] text-[#1686c9]">
          <WalletCards aria-hidden="true" size={18} />
        </span>
        <span>
          <span className="block text-sm font-semibold text-[#26323d]">{beneficiary.name}</span>
          <span className="mt-1 block text-[11px] text-[#89939d]">{beneficiary.category}</span>
        </span>
      </div>
      <dl className="m-0 mt-5 grid">
        <DetailRow label="Bank" value={beneficiary.bankName ?? 'Not provided'} />
        <DetailRow label="Account name" value={beneficiary.accountName ?? 'Not provided'} />
        <DetailRow
          label="Account number"
          value={`•••• ${beneficiary.accountNumberLast4 ?? '••••'}`}
        />
        <DetailRow label="Bank code" value={beneficiary.bankCode ?? 'Not provided'} />
        <DetailRow label="Currency" value={beneficiary.currency} />
        {beneficiary.narration && <DetailRow label="Narration" value={beneficiary.narration} />}
      </dl>
      <p className="mb-0 mt-4 text-[10px] leading-4 text-[#89939d]">
        Account numbers remain masked. Editing is not available for saved Beneficiaries.
      </p>
    </section>
  );
}

function TransferHistory({
  isLoading,
  error,
  items,
  page,
  isFetching,
  hasMore,
  total,
  onPageChange,
}: {
  isLoading: boolean;
  error?: string;
  items: TransactionPageData['items'];
  page: number;
  isFetching: boolean;
  hasMore: boolean;
  total: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-[#e7ebef] bg-white shadow-[0_2px_10px_rgba(22,35,49,.03)]">
      <div className="border-b border-[#edf0f3] px-4 py-4 sm:px-5">
        <h2 className="m-0 text-sm font-semibold text-[#26323d]">Transfer history</h2>
        <p className="mb-0 mt-1 text-xs text-[#89939d]">
          Recorded transfers to this Beneficiary{total > 0 ? ` · ${total} total` : ''}
        </p>
      </div>
      {isLoading ? (
        <p className="m-0 px-5 py-10 text-center text-sm text-[#74808c]" role="status">
          Loading transfer history…
        </p>
      ) : error ? (
        <p className="m-0 px-5 py-10 text-center text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : items.length ? (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[590px] border-collapse text-left">
              <thead className="bg-[#f8fafb] text-[10px] font-semibold uppercase tracking-[.05em] text-[#89939d]">
                <tr>
                  <th className="px-4 py-3 sm:px-5">Reference</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf0f3]">
                {items.map((item) => (
                  <tr key={item.id}>
                    <td
                      className="max-w-[190px] truncate px-4 py-3.5 font-mono text-[10px] text-[#64717d] sm:px-5"
                      title={item.reference}
                    >
                      {item.reference}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-[10px] text-[#74808c]">
                      {formatDate(item.createdAt)}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-medium ${statusStyle(item.status)}`}
                      >
                        {formatStatus(item.status)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right text-xs font-semibold tabular-nums text-[#26323d]">
                      {formatMinorUnits(item.amountMinor, item.currency)}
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
          <span className="mx-auto mb-3 grid size-10 place-items-center rounded-full bg-[#eaf6fd] text-[#1686c9]">
            <ArrowDownLeft aria-hidden="true" size={18} />
          </span>
          <p className="m-0 text-sm font-medium text-[#53606d]">No transfers yet</p>
          <p className="mb-0 mt-1 text-xs text-[#89939d]">
            Confirmed transfer records to this Beneficiary appear here.
          </p>
        </div>
      )}
    </section>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-[#f0f2f5] py-3">
      <dt className="shrink-0 text-xs text-[#89939d]">{label}</dt>
      <dd className="m-0 text-right text-xs font-medium text-[#53606d]">{value}</dd>
    </div>
  );
}

function BeneficiaryDetailLoading() {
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

function statusStyle(status: string) {
  if (['SUCCEEDED', 'CONFIRMED', 'COMPLETED'].includes(status))
    return 'bg-[#e8f7ef] text-[#238457]';
  if (['FAILED', 'REVERSED', 'CANCELLED'].includes(status)) return 'bg-[#fff0ee] text-[#b3493e]';
  return 'bg-[#fff7e5] text-[#9b6b0c]';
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
