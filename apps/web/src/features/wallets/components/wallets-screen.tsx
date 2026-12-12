'use client';

import Link from 'next/link';
import { useMemo, useState, type ReactNode } from 'react';
import {
  ArrowDownLeft,
  ArrowRight,
  CreditCard,
  LayoutDashboard,
  Plus,
  Search,
  Settings2,
  WalletCards,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';
import { Input } from '@/components/ui/input';
import { formatMinorUnits } from '@/lib/format-money';
import type { BeneficiaryFormValues } from '@/features/beneficiaries/schemas/beneficiary.schema';
import type { WalletFormValues } from '../schemas/wallet.schema';
import type { Beneficiary, Wallet } from '../types';
import { useWallets } from '../hooks/use-wallets';
import { AddBeneficiaryDialog, CreateWalletDialog } from './destination-dialogs';

type DestinationTab = 'wallets' | 'beneficiaries';

const navigation = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Transactions', href: '/transactions', icon: ArrowDownLeft },
  { label: 'My Wallet', href: '/wallets', icon: WalletCards },
  { label: 'Split Rules', href: '/split-rules', icon: Settings2 },
] as const;

const cardStyles = [
  { background: 'bg-[#e8f8ef]', icon: 'bg-[#2bad69]', progress: 'bg-[#31b875]' },
  { background: 'bg-[#fff0ed]', icon: 'bg-[#f26f5b]', progress: 'bg-[#f26f5b]' },
  { background: 'bg-[#f2edff]', icon: 'bg-[#9167e8]', progress: 'bg-[#9167e8]' },
] as const;

/** Lists the user's saved Wallets and Beneficiaries from their authenticated APIs. */
export function WalletsScreen({ initialTab = 'wallets' }: { initialTab?: DestinationTab }) {
  const [tab, setTab] = useState<DestinationTab>(initialTab);
  const [showWalletDialog, setShowWalletDialog] = useState(false);
  const [showBeneficiaryDialog, setShowBeneficiaryDialog] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [actionError, setActionError] = useState('');
  const data = useWallets();
  const filteredWallets = useMemo(
    () =>
      (data.wallets.data ?? []).filter((wallet) =>
        `${wallet.name} ${wallet.category} ${wallet.description ?? ''}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [data.wallets.data, search],
  );
  const filteredBeneficiaries = useMemo(
    () =>
      (data.beneficiaries.data ?? []).filter((beneficiary) =>
        `${beneficiary.name} ${beneficiary.category} ${beneficiary.bankName ?? ''} ${beneficiary.accountName ?? ''}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [data.beneficiaries.data, search],
  );

  const createWallet = async (values: WalletFormValues) => {
    setActionError('');
    await data.addWallet.mutateAsync(values);
  };

  const createBeneficiary = async (values: BeneficiaryFormValues) => {
    setActionError('');
    await data.addBeneficiary.mutateAsync(values);
  };

  const archiveBeneficiary = async (beneficiary: Beneficiary) => {
    const confirmed = window.confirm(
      `Remove ${beneficiary.name} from your Beneficiaries? Its active split rule will also be paused.`,
    );
    if (!confirmed) return;
    setActionError('');
    try {
      await data.removeBeneficiary.mutateAsync(beneficiary.id);
    } catch (error) {
      setActionError(error instanceof Error ? error.message : 'Beneficiary could not be removed.');
    }
  };

  return (
    <main className="min-h-screen bg-[#f4f7fa] text-[#18212b]">
      <DestinationNavigation
        onSearch={() => setSearchOpen((open) => !open)}
        searchOpen={searchOpen}
      />
      <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-7 lg:px-9">
        <div className="mb-4 flex items-center gap-2 text-[11px] text-[#89939d]">
          <Link className="text-[#4e5b68] no-underline hover:text-[#1686c9]" href="/dashboard">
            Dashboard
          </Link>
          <span aria-hidden="true">/</span>
          <span>Destinations</span>
        </div>

        <section className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="m-0 font-arimo text-[25px] font-normal tracking-[-.025em] sm:text-[30px]">
              Destinations
            </h1>
            <p className="mb-0 mt-1 text-sm text-[#74808c]">
              Manage your Wallets and saved Beneficiaries.
            </p>
          </div>
          <Button
            className="min-h-10 gap-2 rounded-lg bg-[#28a8f2] px-4 text-xs font-semibold hover:bg-[#168fd7]"
            onClick={() => {
              setActionError('');
              if (tab === 'wallets') setShowWalletDialog(true);
              else setShowBeneficiaryDialog(true);
            }}
            type="button"
          >
            <Plus aria-hidden="true" size={15} />
            {tab === 'wallets' ? 'Create Wallet' : 'Add Beneficiary'}
          </Button>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#e7ebef] bg-white shadow-[0_2px_10px_rgba(22,35,49,.03)]">
          <div className="flex items-center justify-between gap-4 border-b border-[#edf0f3] px-4 sm:px-5">
            <div aria-label="Destination category" className="flex gap-5" role="tablist">
              <DestinationTabButton active={tab === 'wallets'} onClick={() => setTab('wallets')}>
                Wallets
              </DestinationTabButton>
              <DestinationTabButton
                active={tab === 'beneficiaries'}
                onClick={() => setTab('beneficiaries')}
              >
                Beneficiaries
              </DestinationTabButton>
            </div>
            {tab === 'wallets' && (
              <span className="hidden items-center gap-1.5 text-[11px] text-[#89939d] sm:flex">
                <span className="size-1.5 rounded-full bg-[#28a8f2]" />
                Balances are ledger-derived
              </span>
            )}
          </div>

          {actionError && (
            <p
              className="m-0 border-b border-[#f6d6d2] bg-[#fff8f7] px-5 py-3 text-sm text-red-700"
              role="alert"
            >
              {actionError}
            </p>
          )}

          {searchOpen && (
            <div className="border-b border-[#edf0f3] px-4 py-3 sm:px-5">
              <Input
                aria-label="Search destinations"
                autoFocus
                className="h-10 min-h-10 w-full rounded-lg border-[#e1e7ec] text-sm focus:border-[#28a8f2] sm:max-w-sm"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, category or bank"
                value={search}
              />
            </div>
          )}

          {tab === 'wallets' ? (
            <WalletCollection
              isLoading={data.wallets.isLoading}
              error={data.wallets.error?.message}
              wallets={filteredWallets}
              searchActive={Boolean(search.trim())}
              onClearSearch={() => setSearch('')}
              onCreate={() => setShowWalletDialog(true)}
            />
          ) : (
            <BeneficiaryCollection
              isLoading={data.beneficiaries.isLoading}
              error={data.beneficiaries.error?.message}
              beneficiaries={filteredBeneficiaries}
              searchActive={Boolean(search.trim())}
              onClearSearch={() => setSearch('')}
              removePending={data.removeBeneficiary.isPending}
              onAdd={() => setShowBeneficiaryDialog(true)}
              onArchive={archiveBeneficiary}
            />
          )}
        </section>
      </div>

      {showWalletDialog && (
        <CreateWalletDialog onClose={() => setShowWalletDialog(false)} onSave={createWallet} />
      )}
      {showBeneficiaryDialog && (
        <AddBeneficiaryDialog
          onClose={() => setShowBeneficiaryDialog(false)}
          onSave={createBeneficiary}
        />
      )}
    </main>
  );
}

function DestinationNavigation({
  onSearch,
  searchOpen,
}: {
  onSearch: () => void;
  searchOpen: boolean;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e7ebef] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-7 lg:px-9">
        <BrandLogoLink href="/dashboard" />
        <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 md:flex">
          {navigation.map(({ label, href, icon: Icon }) => (
            <Link
              aria-current={label === 'My Wallet' ? 'page' : undefined}
              className={`flex h-full items-center gap-2 border-b-2 px-3 text-[13px] no-underline ${label === 'My Wallet' ? 'border-[#28a8f2] font-semibold text-[#18212b]' : 'border-transparent text-[#7d8792] hover:text-[#18212b]'}`}
              href={href}
              key={label}
            >
              <Icon aria-hidden="true" size={15} />
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 text-[#74808c]">
          <button
            aria-label="Search destinations"
            aria-expanded={searchOpen}
            className="grid size-9 place-items-center rounded-lg border border-[#e8edf1] bg-white"
            onClick={onSearch}
            type="button"
          >
            <Search aria-hidden="true" size={16} />
          </button>
          <span
            className="grid size-8 place-items-center rounded-full bg-[#eaf6fd] text-[11px] font-semibold text-[#1686c9]"
            title="PaySplit account"
          >
            P
          </span>
        </div>
      </div>
      <nav
        aria-label="Mobile navigation"
        className="flex gap-1 overflow-x-auto border-t border-[#f0f2f5] px-3 md:hidden"
      >
        {navigation.map(({ label, href }) => (
          <Link
            aria-current={label === 'My Wallet' ? 'page' : undefined}
            className={`whitespace-nowrap px-3 py-3 text-xs no-underline ${label === 'My Wallet' ? 'font-semibold text-[#1686c9]' : 'text-[#66727e]'}`}
            href={href}
            key={label}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function DestinationTabButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      aria-selected={active}
      className={`border-b-2 py-4 text-xs ${active ? 'border-[#28a8f2] font-semibold text-[#26323d]' : 'border-transparent text-[#89939d]'}`}
      onClick={onClick}
      role="tab"
      type="button"
    >
      {children}
    </button>
  );
}

function WalletCollection({
  isLoading,
  error,
  wallets,
  searchActive,
  onClearSearch,
  onCreate,
}: {
  isLoading: boolean;
  error?: string;
  wallets: Wallet[];
  searchActive: boolean;
  onClearSearch: () => void;
  onCreate: () => void;
}) {
  if (isLoading) return <LoadingCollection />;
  if (error) return <CollectionError message={error} />;
  if (!wallets.length && searchActive) {
    return (
      <EmptyCollection
        icon={<Search aria-hidden="true" size={20} />}
        title="No matching Wallets"
        body="Try another Wallet name or category."
        action="Clear search"
        onAction={onClearSearch}
      />
    );
  }
  if (!wallets.length) {
    return (
      <EmptyCollection
        icon={<WalletCards aria-hidden="true" size={20} />}
        title="No Wallets yet"
        body="Create a Wallet to start receiving your salary allocations."
        action="Create Wallet"
        onAction={onCreate}
      />
    );
  }

  return (
    <div className="p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {wallets.map((wallet, index) => (
          <WalletCard
            key={wallet.id}
            wallet={wallet}
            style={cardStyles[index % cardStyles.length]}
          />
        ))}
      </div>
    </div>
  );
}

function WalletCard({ wallet, style }: { wallet: Wallet; style: (typeof cardStyles)[number] }) {
  const progress = getTargetProgress(wallet.balanceMinor, wallet.targetMinor);
  return (
    <Link
      className={`block min-w-0 rounded-xl border border-black/[.035] p-4 no-underline transition hover:-translate-y-0.5 hover:shadow-md ${style.background}`}
      href={`/wallets/${wallet.id}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-lg text-white ${style.icon}`}
          >
            <WalletCards aria-hidden="true" size={17} />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-[#26323d]">
              {wallet.name}
            </span>
            <span className="mt-1 block truncate text-[11px] text-[#6f7a84]">
              {wallet.category}
            </span>
          </span>
        </div>
        <ArrowRight aria-hidden="true" className="shrink-0 text-[#7c8791]" size={16} />
      </div>
      <div className="mt-5 flex items-end justify-between gap-3">
        <span className="text-[11px] text-[#6f7a84]">Wallet balance</span>
        <span className="whitespace-nowrap text-base font-semibold tabular-nums text-[#26323d]">
          {formatMinorUnits(wallet.balanceMinor, wallet.currency)}
        </span>
      </div>
      {wallet.targetMinor ? (
        <div className="mt-3">
          <div className="mb-1.5 flex justify-between gap-3 text-[10px] text-[#6f7a84]">
            <span>Target {formatMinorUnits(wallet.targetMinor, wallet.currency)}</span>
            <span>{progress}%</span>
          </div>
          <div
            aria-label={`Target progress ${progress}%`}
            className="h-1.5 overflow-hidden rounded-full bg-white/70"
            role="progressbar"
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={progress}
          >
            <span
              className={`block h-full rounded-full ${style.progress}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : (
        <p className="mb-0 mt-3 text-[10px] text-[#6f7a84]">No target set</p>
      )}
      {wallet.description && (
        <p className="mb-0 mt-3 truncate text-[11px] text-[#65727d]">{wallet.description}</p>
      )}
    </Link>
  );
}

function BeneficiaryCollection({
  isLoading,
  error,
  beneficiaries,
  searchActive,
  onClearSearch,
  removePending,
  onAdd,
  onArchive,
}: {
  isLoading: boolean;
  error?: string;
  beneficiaries: Beneficiary[];
  searchActive: boolean;
  onClearSearch: () => void;
  removePending: boolean;
  onAdd: () => void;
  onArchive: (beneficiary: Beneficiary) => void;
}) {
  if (isLoading) return <LoadingCollection />;
  if (error) return <CollectionError message={error} />;
  if (!beneficiaries.length && searchActive) {
    return (
      <EmptyCollection
        icon={<Search aria-hidden="true" size={20} />}
        title="No matching Beneficiaries"
        body="Try another recipient name, category or bank."
        action="Clear search"
        onAction={onClearSearch}
      />
    );
  }
  if (!beneficiaries.length) {
    return (
      <EmptyCollection
        icon={<CreditCard aria-hidden="true" size={20} />}
        title="No Beneficiaries yet"
        body="Add a Beneficiary to create a saved destination for salary allocations."
        action="Add Beneficiary"
        onAction={onAdd}
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[690px] border-collapse text-left">
        <thead className="bg-[#f8fafb] text-[10px] font-semibold uppercase tracking-[.055em] text-[#89939d]">
          <tr>
            <th className="px-5 py-3">Beneficiary</th>
            <th className="px-5 py-3">Category</th>
            <th className="px-5 py-3">Bank</th>
            <th className="px-5 py-3">Account</th>
            <th className="px-5 py-3">Currency</th>
            <th className="px-5 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#edf0f3]">
          {beneficiaries.map((beneficiary) => (
            <tr className="hover:bg-[#fbfcfd]" key={beneficiary.id}>
              <td className="px-5 py-3.5">
                <Link
                  className="text-xs font-semibold text-[#26323d] no-underline hover:text-[#1686c9]"
                  href={`/beneficiaries/${beneficiary.id}`}
                >
                  {beneficiary.name}
                </Link>
                {beneficiary.accountName && (
                  <p className="mb-0 mt-1 text-[10px] text-[#89939d]">{beneficiary.accountName}</p>
                )}
              </td>
              <td className="px-5 py-3.5 text-xs text-[#64717d]">{beneficiary.category}</td>
              <td className="px-5 py-3.5 text-xs text-[#64717d]">{beneficiary.bankName ?? '—'}</td>
              <td className="px-5 py-3.5 font-mono text-xs text-[#64717d]">
                •••• {beneficiary.accountNumberLast4 ?? '••••'}
              </td>
              <td className="px-5 py-3.5 text-xs text-[#64717d]">{beneficiary.currency}</td>
              <td className="px-5 py-3.5 text-right">
                <button
                  className="text-xs font-medium text-red-600 hover:underline"
                  disabled={removePending}
                  onClick={() => onArchive(beneficiary)}
                  type="button"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LoadingCollection() {
  return (
    <div
      aria-label="Loading destinations"
      className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3"
      role="status"
    >
      {[1, 2, 3].map((item) => (
        <div className="h-[156px] animate-pulse rounded-xl bg-[#f2f5f7]" key={item} />
      ))}
    </div>
  );
}

function CollectionError({ message }: { message: string }) {
  return (
    <p className="m-0 px-5 py-10 text-center text-sm text-red-700" role="alert">
      {message}
    </p>
  );
}

function EmptyCollection({
  icon,
  title,
  body,
  action,
  onAction,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  action: string;
  onAction: () => void;
}) {
  return (
    <div className="px-5 py-14 text-center">
      <span className="mx-auto mb-3 grid size-11 place-items-center rounded-full bg-[#eaf6fd] text-[#1686c9]">
        {icon}
      </span>
      <h2 className="m-0 text-sm font-semibold text-[#26323d]">{title}</h2>
      <p className="mb-4 mt-1 text-xs text-[#89939d]">{body}</p>
      <Button
        className="min-h-9 rounded-lg bg-[#28a8f2] px-4 text-xs"
        onClick={onAction}
        type="button"
      >
        {action}
      </Button>
    </div>
  );
}

function getTargetProgress(balanceMinor: string, targetMinor: string | null) {
  if (!targetMinor || BigInt(targetMinor) <= 0n) return 0;
  const balance = BigInt(balanceMinor);
  if (balance <= 0n) return 0;
  const percentage = (balance * 100n) / BigInt(targetMinor);
  return Number(percentage > 100n ? 100n : percentage);
}
