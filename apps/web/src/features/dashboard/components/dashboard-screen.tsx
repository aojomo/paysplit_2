'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Search,
  Settings2,
  WalletCards,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { formatMinorUnits } from '@/lib/format-money';
import { useDashboardData } from '../hooks/use-dashboard-data';
import type { Transaction } from '../types';
import { SalarySetupWizard } from './salary-setup-wizard';

const navigation = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Transactions', href: '/transactions', icon: ArrowDownLeft },
  { label: 'My Wallet', href: '/wallets', icon: WalletCards },
  { label: 'Split Rules', href: '/split-rules', icon: Settings2 },
] as const;

/** Screenshot-driven home for API-backed account and financial activity. */
export function DashboardScreen() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSalarySetup, setShowSalarySetup] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('');
  const [today, setToday] = useState<Date | null>(null);
  const data = useDashboardData(search);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setToday(new Date()));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has('setup')) return;
    url.searchParams.delete('setup');
    window.history.replaceState(null, '', url);
    const frame = window.requestAnimationFrame(() => setShowSalarySetup(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const email = data.me.data?.email ?? '';
  const name = data.me.data?.firstName?.trim() || 'there';
  const summaryCurrencies = data.summary.data?.currencies ?? [];
  const latestCurrency =
    summaryCurrencies.find((summary) => summary.currency === selectedCurrency) ??
    summaryCurrencies[0];
  const currentMonth = latestCurrency?.months.at(-1);
  const monthLabel = currentMonth
    ? new Intl.DateTimeFormat('en', { month: 'long' }).format(
        new Date(`${currentMonth.month}T00:00:00Z`),
      )
    : 'This month';

  const signOut = async () => {
    await getSupabaseBrowserClient().auth.signOut();
    router.replace('/?auth=login');
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearch(searchInput.trim());
  };

  return (
    <main className="min-h-screen bg-[#f4f7fa] text-[#18212b]">
      <header className="sticky top-0 z-30 border-b border-[#e7ebef] bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-7 lg:px-9">
          <BrandLogoLink href="/dashboard" />

          <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 md:flex">
            {navigation.map(({ label, href, icon: Icon }, index) => (
              <Link
                aria-current={index === 0 ? 'page' : undefined}
                className={`flex h-full items-center gap-2 border-b-2 px-4 text-[13px] font-medium no-underline transition-colors ${index === 0 ? 'border-[#28a8f2] text-[#17212b]' : 'border-transparent text-[#7d8792] hover:text-[#18212b]'}`}
                href={href}
                key={label}
              >
                <Icon aria-hidden="true" className="md:hidden lg:block" size={15} />
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              aria-label="Search transactions"
              className="grid size-9 place-items-center rounded-lg border border-[#e8edf1] bg-white text-[#65717c] hover:bg-[#f6f9fb] md:hidden"
              onClick={() => setShowMobileSearch((visible) => !visible)}
              type="button"
            >
              <Search size={17} />
            </button>
            <div className="relative hidden md:block">
              <Search
                aria-hidden="true"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#98a2ad]"
                size={15}
              />
              <form onSubmit={submitSearch}>
                <Input
                  aria-label="Search transactions"
                  className="h-9 w-[170px] rounded-lg border-[#e8edf1] bg-[#f8fafb] pl-9 text-xs focus:w-[220px] sm:w-[190px]"
                  id="dashboard-search"
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search activity"
                  value={searchInput}
                />
              </form>
            </div>
            <div className="relative">
              <button
                aria-expanded={showNotifications}
                aria-label="Notifications"
                className="relative grid size-9 place-items-center rounded-lg border border-[#e8edf1] bg-white text-[#65717c] hover:bg-[#f6f9fb]"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfile(false);
                }}
                type="button"
              >
                <Bell size={17} />
                {!!data.notifications.data?.length && (
                  <span className="absolute right-[7px] top-[6px] size-1.5 rounded-full bg-[#28a8f2]" />
                )}
              </button>
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 top-[46px] z-40 w-[min(340px,calc(100vw-32px))] rounded-xl border border-[#e7ebef] bg-white p-4 shadow-[0_16px_50px_rgba(20,32,45,.16)]"
                    exit={{ opacity: 0, y: -5 }}
                    initial={{ opacity: 0, y: -5 }}
                    transition={{ duration: reduceMotion ? 0 : 0.16 }}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <h2 className="m-0 text-sm font-semibold">Notifications</h2>
                      <button
                        aria-label="Close notifications"
                        onClick={() => setShowNotifications(false)}
                        type="button"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    {data.notifications.isLoading ? (
                      <p className="text-sm text-[#74808c]">Loading notifications…</p>
                    ) : data.notifications.error ? (
                      <p className="text-sm text-red-700" role="alert">
                        {data.notifications.error.message}
                      </p>
                    ) : data.notifications.data?.length ? (
                      <ul className="m-0 grid max-h-[340px] list-none gap-2 overflow-auto p-0">
                        {data.notifications.data.slice(0, 8).map((notification) => (
                          <li className="rounded-lg bg-[#f7f9fb] p-3" key={notification.id}>
                            <p className="m-0 text-sm font-medium">{notification.title}</p>
                            <p className="mb-1 mt-1 text-xs leading-5 text-[#74808c]">
                              {notification.body}
                            </p>
                            <time className="text-[10px] text-[#9ba4ad]">
                              {formatDate(notification.createdAt)}
                            </time>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="m-0 py-5 text-center text-sm text-[#74808c]">
                        You’re all caught up.
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="relative">
              <button
                aria-expanded={showProfile}
                aria-label="Account menu"
                className="flex h-9 items-center gap-2 rounded-lg border border-[#e8edf1] bg-white px-2.5 text-xs font-medium hover:bg-[#f6f9fb]"
                onClick={() => {
                  setShowProfile(!showProfile);
                  setShowNotifications(false);
                }}
                type="button"
              >
                <span className="grid size-5 place-items-center rounded-full bg-[#e3f3fd] text-[10px] font-bold uppercase text-[#1686c9]">
                  {name.slice(0, 1)}
                </span>
                <span className="hidden max-w-[100px] truncate sm:inline">{name}</span>
                <ChevronDown size={13} />
              </button>
              <AnimatePresence>
                {showProfile && (
                  <motion.div
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 top-[46px] z-40 w-[270px] rounded-xl border border-[#e7ebef] bg-white p-4 shadow-[0_16px_50px_rgba(20,32,45,.16)]"
                    exit={{ opacity: 0, y: -5 }}
                    initial={{ opacity: 0, y: -5 }}
                    transition={{ duration: reduceMotion ? 0 : 0.16 }}
                  >
                    <p className="mb-1 truncate text-sm font-semibold">{email || 'Your account'}</p>
                    <p className="mt-0 text-xs text-[#7d8792]">PaySplit account</p>
                    <div className="my-3 h-px bg-[#edf0f3]" />
                    <Link
                      className="flex w-full items-center gap-2 py-2 text-sm text-[#53606d] hover:text-[#18212b]"
                      href="/settings"
                      onClick={() => setShowProfile(false)}
                    >
                      <Settings2 size={15} /> Profile &amp; Settings
                    </Link>
                    <button
                      className="flex w-full items-center gap-2 py-2 text-left text-sm text-[#53606d] hover:text-[#18212b]"
                      onClick={signOut}
                      type="button"
                    >
                      <LogOut size={15} /> Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <nav
          aria-label="Mobile navigation"
          className="flex gap-1 overflow-x-auto border-t border-[#f0f2f5] px-3 md:hidden"
        >
          {navigation.map(({ label, href }) => (
            <Link
              className={`whitespace-nowrap px-3 py-3 text-xs no-underline ${label === 'Dashboard' ? 'font-semibold text-[#1686c9]' : 'text-[#66727e]'}`}
              href={href}
              key={label}
            >
              {label}
            </Link>
          ))}
        </nav>
        {showMobileSearch && (
          <form className="border-t border-[#f0f2f5] p-3 md:hidden" onSubmit={submitSearch}>
            <Input
              aria-label="Search transactions"
              autoFocus
              className="h-10"
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search transactions"
              value={searchInput}
            />
          </form>
        )}
      </header>

      <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-7 lg:px-9">
        <div className="mb-4 flex items-center gap-2 text-[11px] text-[#89939d]">
          <span className="text-[#4e5b68]">Dashboard</span>
          <span>/</span>
          <span>Overview</span>
        </div>
        <section className="relative isolate overflow-hidden rounded-[14px] bg-[#071724] px-5 py-6 text-white shadow-sm sm:px-8 sm:py-7 lg:px-10">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_95%,rgba(0,135,201,.28),transparent_46%),linear-gradient(115deg,#07131d_0%,#071b29_55%,#101a22_100%)]" />
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <p className="mb-2 text-xs font-medium text-[#a9c2d1]">
                {today ? formatLongDate(today) : 'Your PaySplit overview'}
              </p>
              <h1 className="m-0 font-arimo text-[26px] font-normal tracking-[-.025em] sm:text-[30px]">
                Good {today ? getDayPart(today) : 'day'}, {capitalize(name)}.
              </h1>
              <p className="mb-0 mt-2 max-w-lg text-xs leading-5 text-[#a9bbc6]">
                Your salary activity and allocations, all in one place.
              </p>
            </div>
            <div className="flex min-w-0 items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[.055] p-4 sm:min-w-[310px] sm:justify-start sm:gap-5">
              <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/10 text-[#53bbff]">
                <CreditCard size={19} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="mb-1 text-[10px] uppercase tracking-[.12em] text-[#a9bbc6]">
                  Salary account
                </p>
                {data.collection.isLoading ? (
                  <p className="m-0 text-sm">Checking account…</p>
                ) : data.collection.error ? (
                  <p className="m-0 text-xs text-rose-200">Account unavailable</p>
                ) : data.collection.data?.status === 'ACTIVE' ? (
                  <>
                    <p className="m-0 truncate text-sm font-medium">
                      {data.collection.data.provider === 'MOCK'
                        ? 'PaySplit Demo Account'
                        : (data.collection.data.bankName ?? 'Collection account')}
                    </p>
                    <p className="mb-0 mt-1 text-[11px] text-[#b1c3ce]">
                      {data.collection.data.provider === 'MOCK'
                        ? 'Demo only · cannot receive real transfers'
                        : `${data.collection.data.accountNumberMasked ?? 'Account active'} · ${data.collection.data.currency}`}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="m-0 text-sm font-medium">Set up salary account</p>
                    <p className="mb-0 mt-1 text-[11px] text-[#b1c3ce]">
                      Receive verified salary payments
                    </p>
                  </>
                )}
              </div>
              <button
                className="shrink-0 rounded-lg bg-[#28a8f2] px-3 py-2 text-[11px] font-semibold text-white hover:bg-[#188fd5]"
                onClick={() => setShowSalarySetup(true)}
                type="button"
              >
                Setup checklist <ArrowRight className="ml-1 inline" size={12} />
              </button>
              {data.collection.data?.status === 'PENDING' && (
                <span className="shrink-0 rounded-full bg-amber-300/10 px-2.5 py-1 text-[10px] text-amber-100">
                  Pending
                </span>
              )}
              {data.collection.data?.status === 'ACTIVE' && (
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                  <Check size={15} />
                </span>
              )}
            </div>
          </div>
        </section>

        {data.kyc.data && data.kyc.data.status !== 'APPROVED' && (
          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#d7eaf8] bg-[#edf8ff] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CircleHelp className="mt-0.5 shrink-0 text-[#258ecc]" size={17} />
              <div>
                <p className="m-0 text-sm font-semibold text-[#263d4b]">
                  Identity verification {data.kyc.data.status.toLowerCase().replaceAll('_', ' ')}
                </p>
                <p className="mb-0 mt-1 text-xs text-[#687b88]">
                  Complete verification to enable salary allocation and transfers.
                </p>
              </div>
            </div>
            <Link
              className="shrink-0 text-xs font-semibold text-[#1686c9] no-underline"
              href="/kyc"
            >
              Continue verification <ArrowRight className="ml-1 inline" size={13} />
            </Link>
          </div>
        )}
        {data.kyc.error && (
          <p className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-700" role="alert">
            Could not load identity verification status: {data.kyc.error.message}
          </p>
        )}

        <section
          aria-label="Salary overview"
          className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
        >
          <MetricCard
            title="Salary received · 6 months"
            value={
              data.summary.isLoading
                ? null
                : data.summary.error
                  ? 'Unavailable'
                  : latestCurrency
                    ? formatMinorUnits(latestCurrency.totalReceivedMinor, latestCurrency.currency)
                    : formatMinorUnits('0', 'NGN')
            }
            note={
              latestCurrency
                ? `${latestCurrency.receiptCount} confirmed receipt${latestCurrency.receiptCount === 1 ? '' : 's'}`
                : 'No confirmed receipts yet'
            }
            icon={<ArrowDownLeft size={17} />}
            accent="blue"
          />
          <MetricCard
            title={`${monthLabel} salary`}
            value={
              data.summary.isLoading
                ? null
                : data.summary.error
                  ? 'Unavailable'
                  : currentMonth && latestCurrency
                    ? formatMinorUnits(currentMonth.receivedMinor, latestCurrency.currency)
                    : formatMinorUnits('0', latestCurrency?.currency ?? 'NGN')
            }
            note="Confirmed salary receipts"
            icon={<CreditCard size={17} />}
            accent="green"
          />
          <MetricCard
            title="Wallets"
            value={
              data.wallets.isLoading
                ? null
                : data.wallets.error
                  ? 'Unavailable'
                  : String(data.wallets.data?.length ?? 0)
            }
            note="Active savings destinations"
            icon={<WalletCards size={17} />}
            accent="purple"
          />
          <MetricCard
            title="Latest salary"
            value={
              data.summary.isLoading
                ? null
                : data.summary.error
                  ? 'Unavailable'
                  : data.summary.data?.latestConfirmedAt
                    ? formatDate(data.summary.data.latestConfirmedAt)
                    : 'No receipt yet'
            }
            note="Most recent confirmed payment"
            icon={<Clock3 size={17} />}
            accent="orange"
          />
        </section>
        {data.summary.error && (
          <p className="mt-2 text-xs text-rose-700" role="alert">
            Salary summary could not be loaded. {data.summary.error.message}
          </p>
        )}

        <div className="mt-4 grid items-start gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,.9fr)]">
          <section className="min-w-0 rounded-xl border border-[#e7ebef] bg-white p-4 shadow-[0_2px_10px_rgba(25,40,55,.025)] sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="m-0 text-[15px] font-semibold">Salary activity</h2>
                <p className="mb-0 mt-1 text-xs text-[#87919b]">
                  Confirmed receipts over the last six months
                </p>
              </div>
              <div className="flex items-center gap-2">
                {summaryCurrencies.length > 1 && (
                  <select
                    aria-label="Salary activity currency"
                    className="h-7 rounded-md border border-[#e7ebef] bg-white px-2 text-[10px] text-[#53606d]"
                    onChange={(event) => setSelectedCurrency(event.target.value)}
                    value={latestCurrency?.currency ?? ''}
                  >
                    {summaryCurrencies.map((summary) => (
                      <option key={summary.currency} value={summary.currency}>
                        {summary.currency}
                      </option>
                    ))}
                  </select>
                )}
                <span className="flex items-center gap-1.5 rounded-full bg-[#eff8fe] px-2.5 py-1 text-[10px] font-medium text-[#218aca]">
                  <span className="size-1.5 rounded-full bg-[#28a8f2]" />
                  Actual receipts
                </span>
              </div>
            </div>
            <SalaryChart
              data={latestCurrency?.months ?? []}
              currency={latestCurrency?.currency ?? 'NGN'}
              total={latestCurrency?.totalReceivedMinor ?? '0'}
              loading={data.summary.isLoading}
            />
          </section>
          <section
            className="rounded-xl border border-[#e7ebef] bg-white p-4 shadow-[0_2px_10px_rgba(25,40,55,.025)] sm:p-5"
            id="wallets"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="m-0 text-[15px] font-semibold">My Wallets</h2>
                <p className="mb-0 mt-1 text-xs text-[#87919b]">Balances from your ledger</p>
              </div>
              <Link
                aria-label="Add a wallet"
                className="text-xs font-semibold text-[#1686c9] no-underline"
                href="/wallets"
              >
                Add Wallet
              </Link>
            </div>
            {data.wallets.isLoading ? (
              <LoadingRows />
            ) : data.wallets.error ? (
              <p className="mt-5 text-sm text-rose-700" role="alert">
                {data.wallets.error.message}
              </p>
            ) : data.wallets.data?.length ? (
              <ul className="mt-4 grid list-none gap-2 p-0">
                {data.wallets.data.slice(0, 4).map((wallet) => (
                  <li
                    className="flex items-center gap-3 rounded-lg border border-[#eef1f4] p-3"
                    key={wallet.id}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#edf7ff] text-[#269cdd]">
                      <WalletCards size={16} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold">{wallet.name}</span>
                      <span className="mt-1 block text-[10px] text-[#8b96a0]">
                        {wallet.category}
                      </span>
                    </span>
                    <span className="whitespace-nowrap text-xs font-semibold">
                      {formatMinorUnits(wallet.balanceMinor, wallet.currency)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyCard
                title="No Wallets yet"
                text="Create a Wallet to prepare a savings destination."
                href="/wallets"
                action="Create Wallet"
              />
            )}
            <div className="mt-3 border-t border-[#eef1f4] pt-3">
              <div className="flex items-center justify-between">
                <h3 className="m-0 text-xs font-semibold">Beneficiaries</h3>
                <Link
                  className="text-[10px] font-semibold text-[#1686c9] no-underline"
                  href="/wallets?tab=beneficiaries"
                >
                  Manage
                </Link>
              </div>
              {data.beneficiaries.isLoading ? (
                <p className="mb-0 text-xs text-[#87919b]">Loading…</p>
              ) : data.beneficiaries.error ? (
                <p className="mb-0 mt-2 text-xs text-rose-700">
                  {data.beneficiaries.error.message}
                </p>
              ) : data.beneficiaries.data?.length ? (
                <ul className="mt-2 grid list-none gap-2 p-0">
                  {data.beneficiaries.data.slice(0, 2).map((beneficiary) => (
                    <li
                      className="flex items-center justify-between gap-2 py-1 text-xs"
                      key={beneficiary.id}
                    >
                      <span className="truncate">{beneficiary.name}</span>
                      <span className="shrink-0 text-[10px] text-[#87919b]">
                        {beneficiary.bankName ?? beneficiary.category} · ••••
                        {beneficiary.accountNumberLast4 ?? '••••'}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mb-0 mt-2 text-xs text-[#87919b]">No Beneficiaries added.</p>
              )}
            </div>
          </section>
        </div>

        <section className="mt-4 rounded-xl border border-[#e7ebef] bg-white p-4 shadow-[0_2px_10px_rgba(25,40,55,.025)] sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="m-0 text-[15px] font-semibold">Recent activity</h2>
              <p className="mb-0 mt-1 text-xs text-[#87919b]">
                Salary receipts and confirmed allocation records
              </p>
            </div>
            <Link
              className="flex items-center gap-1 text-xs font-semibold text-[#1686c9] no-underline"
              href="/transactions"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <ActivityList
            items={data.transactions.data?.items ?? []}
            loading={data.transactions.isLoading}
            error={data.transactions.error?.message}
            kycApproved={data.kyc.data?.status === 'APPROVED'}
            onRun={(id) => data.run.mutate(id)}
            runPending={data.run.isPending}
            runError={data.run.error?.message}
          />
        </section>
        <section
          className="mt-4 rounded-xl border border-[#e7ebef] bg-white p-4 sm:p-5"
          id="split-rules"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="m-0 text-[15px] font-semibold">Split rules</h2>
              <p className="mb-0 mt-1 text-xs text-[#87919b]">
                Rules applied to confirmed salary payments
              </p>
            </div>
            <Link
              className="flex items-center gap-1 text-xs font-semibold text-[#1686c9] no-underline"
              href="/split-rules/new"
            >
              Manage rules <ArrowRight size={14} />
            </Link>
          </div>
          {data.rules.isLoading ? (
            <LoadingRows />
          ) : data.rules.error ? (
            <p className="mt-4 text-sm text-rose-700" role="alert">
              {data.rules.error.message}
            </p>
          ) : data.rules.data?.length ? (
            <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {data.rules.data.map((rule) => (
                <div
                  className="flex items-center justify-between gap-3 rounded-lg bg-[#f7f9fb] px-3 py-3"
                  key={rule.id}
                >
                  <div className="min-w-0">
                    <p className="m-0 truncate text-xs font-semibold">{rule.name}</p>
                    <p className="mb-0 mt-1 text-[10px] text-[#87919b]">
                      {rule.method} · Priority {rule.priority}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-1 text-[10px] ${rule.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-[#edf0f3] text-[#7d8792]'}`}
                    >
                      {rule.isActive ? 'Active' : 'Paused'}
                    </span>
                    {rule.isActive && (
                      <button
                        className="text-[10px] font-medium text-[#65717c] hover:text-rose-700"
                        disabled={data.pause.isPending}
                        onClick={() => data.pause.mutate(rule.id)}
                        type="button"
                      >
                        Pause
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyCard
              title="No split rules yet"
              text="Add a Wallet or Beneficiary, then create an allocation rule."
              href="/split-rules/new"
              action="Create a rule"
            />
          )}
          {data.pause.error && (
            <p className="mb-0 mt-2 text-xs text-rose-700" role="alert">
              {data.pause.error.message}
            </p>
          )}
        </section>
      </div>

      <SalarySetupWizard
        open={showSalarySetup}
        onClose={() => setShowSalarySetup(false)}
        user={data.me.data}
        collection={data.collection.data}
        collectionLoading={data.collection.isLoading}
        collectionError={data.collection.error?.message}
        wallets={data.wallets.data}
        beneficiaries={data.beneficiaries.data}
        rules={data.rules.data}
        pending={data.provision.isPending}
        provisionError={data.provision.error?.message}
        onProvision={(identity) => data.provision.mutateAsync(identity)}
        onRefresh={() => void data.collection.refetch()}
        demoEnabled={Boolean(data.demoStatus.data?.enabled)}
        demoPending={data.simulateSalary.isPending}
        onSimulateSalary={(amountMinor, idempotencyKey) =>
          data.simulateSalary.mutateAsync({ amountMinor, idempotencyKey })
        }
      />
    </main>
  );
}

function MetricCard({
  title,
  value,
  note,
  icon,
  accent,
}: {
  title: string;
  value: string | null;
  note: string;
  icon: React.ReactNode;
  accent: 'blue' | 'green' | 'purple' | 'orange';
}) {
  const colors = {
    blue: 'bg-[#eff8fe] text-[#258ecc]',
    green: 'bg-[#eef9f3] text-[#2aa36b]',
    purple: 'bg-[#f4f0ff] text-[#8061c7]',
    orange: 'bg-[#fff5e9] text-[#dc8c33]',
  };
  return (
    <article className="min-w-0 rounded-xl border border-[#e7ebef] bg-white p-4 shadow-[0_2px_10px_rgba(25,40,55,.025)]">
      <div className="flex items-center justify-between gap-3">
        <p className="m-0 truncate text-xs font-medium text-[#77828d]">{title}</p>
        <span className={`grid size-8 shrink-0 place-items-center rounded-lg ${colors[accent]}`}>
          {icon}
        </span>
      </div>
      <p
        className="mb-0 mt-3 truncate text-[21px] font-semibold tracking-[-.04em]"
        aria-live="polite"
      >
        {value === null ? (
          <span className="inline-block h-6 w-28 animate-pulse rounded bg-[#edf0f3]" />
        ) : (
          value
        )}
      </p>
      <p className="mb-0 mt-1 truncate text-[10px] text-[#929ca6]">{note}</p>
    </article>
  );
}

function SalaryChart({
  data,
  currency,
  total,
  loading,
}: {
  data: { month: string; receivedMinor: string }[];
  currency: string;
  total: string;
  loading: boolean;
}) {
  if (loading)
    return (
      <div
        className="mt-5 h-[230px] animate-pulse rounded-lg bg-[#f5f7f9]"
        role="status"
        aria-label="Loading salary chart"
      />
    );
  if (!data.length || data.every((item) => BigInt(item.receivedMinor) === 0n))
    return (
      <div className="mt-5 grid min-h-[220px] place-items-center rounded-lg border border-dashed border-[#e4eaf0] bg-[#fbfcfd] px-4 text-center">
        <div>
          <span className="mx-auto grid size-10 place-items-center rounded-full bg-[#eff8fe] text-[#258ecc]">
            <ArrowDownLeft size={18} />
          </span>
          <p className="mb-1 mt-3 text-sm font-medium">No confirmed salary receipts yet</p>
          <p className="m-0 max-w-[320px] text-xs leading-5 text-[#87919b]">
            Your salary activity will appear here after a verified payment reaches your collection
            account.
          </p>
        </div>
      </div>
    );
  const values = data.map((item) => BigInt(item.receivedMinor));
  const max = values.reduce((largest, amount) => (amount > largest ? amount : largest), 1n);
  const chartHeight = 154;
  return (
    <div className="mt-5 overflow-hidden">
      <div
        aria-label={`Monthly confirmed salary receipts in ${currency}`}
        className="relative h-[195px]"
        role="img"
      >
        <div className="absolute inset-x-0 top-0 flex h-[155px] flex-col justify-between">
          {[0, 1, 2, 3].map((line) => (
            <div className="border-t border-dashed border-[#ebeff2]" key={line} />
          ))}
        </div>
        <div className="absolute inset-x-1 bottom-[25px] top-0 flex items-end justify-around gap-2 sm:gap-5">
          {data.map((item, index) => {
            const height = Math.max(
              4,
              Number((values[index] * BigInt(chartHeight * 1000)) / max) / 1000,
            );
            return (
              <div
                className="group relative flex h-full flex-1 flex-col items-center justify-end"
                key={item.month}
              >
                <div
                  className="absolute bottom-[calc(25px+var(--bar-height))] z-10 hidden whitespace-nowrap rounded-md bg-[#172b39] px-2 py-1 text-[10px] text-white shadow group-hover:block group-focus-within:block"
                  style={{ ['--bar-height' as string]: `${height}px` }}
                >
                  {formatMinorUnits(item.receivedMinor, currency)}
                </div>
                <div
                  aria-label={`${formatMonth(item.month)}: ${formatMinorUnits(item.receivedMinor, currency)}`}
                  className="w-full max-w-[34px] rounded-t-[4px] bg-[#30aaf2] transition-colors hover:bg-[#188fd5]"
                  style={{ height }}
                  tabIndex={0}
                />
                <span className="absolute -bottom-6 text-[10px] text-[#8b96a0]">
                  {formatMonth(item.month)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-[#87919b]">
        <span>Period total</span>
        <span className="font-semibold text-[#394653]">{formatMinorUnits(total, currency)}</span>
      </div>
    </div>
  );
}

function ActivityList({
  items,
  loading,
  error,
  kycApproved,
  onRun,
  runPending,
  runError,
}: {
  items: Transaction[];
  loading: boolean;
  error?: string;
  kycApproved: boolean;
  onRun: (id: string) => void;
  runPending: boolean;
  runError?: string;
}) {
  if (loading) return <LoadingRows />;
  if (error)
    return (
      <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700" role="alert">
        {error}
      </p>
    );
  if (!items.length)
    return (
      <div className="grid min-h-[150px] place-items-center rounded-lg border border-dashed border-[#e4eaf0] bg-[#fbfcfd] px-4 text-center">
        <div>
          <p className="m-0 text-sm font-medium">No financial activity yet</p>
          <p className="mb-0 mt-1 text-xs text-[#87919b]">
            Only confirmed salary receipts and recorded allocations appear here.
          </p>
        </div>
      </div>
    );
  return (
    <>
      <ul className="m-0 grid list-none p-0">
        {items.slice(0, 6).map((item) => (
          <li
            className="grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-3 border-b border-[#f0f2f4] py-3 last:border-0 sm:grid-cols-[38px_minmax(0,1fr)_minmax(90px,auto)_auto] sm:gap-4"
            key={`${item.type}-${item.id}`}
          >
            <span
              className={`grid size-9 place-items-center rounded-full ${item.type === 'SALARY_RECEIPT' ? 'bg-[#eaf8f1] text-[#28a36a]' : item.status === 'FAILED' ? 'bg-rose-50 text-rose-600' : 'bg-[#edf7ff] text-[#269cdd]'}`}
            >
              <ArrowDownLeft size={16} />
            </span>
            <div className="min-w-0">
              <p className="m-0 truncate text-xs font-medium">
                {item.type === 'SALARY_RECEIPT'
                  ? 'Salary received'
                  : item.type === 'WALLET_ALLOCATION'
                    ? `Allocated to ${item.details.destinationName ?? 'Wallet'}`
                    : `Transfer to ${item.details.beneficiaryName ?? 'Beneficiary'}`}
              </p>
              <p className="mb-0 mt-1 truncate text-[10px] text-[#8a959f]">
                {item.reference} · {formatDate(item.createdAt)}
              </p>
            </div>
            <div className="hidden text-right sm:block">
              <p className="m-0 whitespace-nowrap text-xs font-semibold">
                {formatMinorUnits(item.amountMinor, item.currency)}
              </p>
              <StatusPill status={item.status} />
            </div>
            <div className="flex items-center gap-2">
              <span className="whitespace-nowrap text-right text-xs font-semibold sm:hidden">
                {formatMinorUnits(item.amountMinor, item.currency)}
              </span>
              <Link
                aria-label={`View ${item.type.toLowerCase().replaceAll('_', ' ')} details`}
                className="grid size-8 place-items-center rounded-md text-[#8b96a0] hover:bg-[#f4f7f9] hover:text-[#1686c9]"
                href={`/transactions/${item.id}`}
              >
                <ExternalLink size={14} />
              </Link>
            </div>
          </li>
        ))}
      </ul>
      {items.some(
        (item) => item.type === 'SALARY_RECEIPT' && item.details.executionStatus === 'BLOCKED',
      ) && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#f7f9fb] p-3">
          <p className="m-0 text-xs text-[#65717c]">
            {kycApproved
              ? 'A salary split is ready to run.'
              : 'Complete identity verification before running a salary split.'}
          </p>
          {kycApproved && (
            <Button
              className="h-8 text-xs"
              disabled={runPending}
              onClick={() => {
                const pending = items.find(
                  (item) =>
                    item.type === 'SALARY_RECEIPT' && item.details.executionStatus === 'BLOCKED',
                );
                if (pending) onRun(pending.id);
              }}
              type="button"
            >
              {runPending ? 'Processing…' : 'Run Now'}
            </Button>
          )}
        </div>
      )}
      {runError && (
        <p className="mb-0 mt-3 text-xs text-rose-700" role="alert">
          {runError}
        </p>
      )}
    </>
  );
}

function StatusPill({ status }: { status: string }) {
  const successful = ['CONFIRMED', 'COMPLETED', 'SUCCEEDED'].includes(status);
  const waiting = ['PENDING', 'PROCESSING', 'REQUIRES_RECONCILIATION'].includes(status);
  return (
    <span
      className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[9px] ${successful ? 'bg-emerald-50 text-emerald-700' : waiting ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}`}
    >
      {status.replaceAll('_', ' ').toLowerCase()}
    </span>
  );
}

function EmptyCard({
  title,
  text,
  href,
  action,
}: {
  title: string;
  text: string;
  href: string;
  action: string;
}) {
  return (
    <div className="my-4 rounded-lg border border-dashed border-[#e4eaf0] bg-[#fbfcfd] p-4">
      <p className="m-0 text-xs font-semibold">{title}</p>
      <p className="mb-3 mt-1 text-xs leading-5 text-[#87919b]">{text}</p>
      <Link className="text-xs font-semibold text-[#1686c9] no-underline" href={href}>
        {action} <ArrowRight className="ml-1 inline" size={13} />
      </Link>
    </div>
  );
}

function LoadingRows() {
  return (
    <div className="mt-4 grid gap-2" role="status" aria-label="Loading">
      <span className="h-12 animate-pulse rounded-lg bg-[#f2f5f7]" />
      <span className="h-12 animate-pulse rounded-lg bg-[#f2f5f7]" />
    </div>
  );
}

function getDayPart(date: Date) {
  const hour = date.getHours();
  return hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening';
}
function capitalize(value: string) {
  return value ? value[0].toUpperCase() + value.slice(1) : 'there';
}
function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
}
function formatLongDate(value: Date) {
  return new Intl.DateTimeFormat('en-NG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(value);
}
function formatMonth(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short' }).format(new Date(`${value}T00:00:00Z`));
}
