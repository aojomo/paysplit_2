import { Suspense } from 'react';

import { WalletsScreen } from '@/features/wallets/components/wallets-screen';

export default function WalletsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  return (
    <Suspense fallback={<WalletsPageLoading />}>
      <WalletsPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function WalletsPageContent({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  return <WalletsScreen initialTab={tab === 'beneficiaries' ? 'beneficiaries' : 'wallets'} />;
}

function WalletsPageLoading() {
  return (
    <main aria-label="Loading destinations" className="min-h-screen animate-pulse bg-[#f4f7fa] p-6" role="status">
      <div className="mx-auto h-16 max-w-[1440px] rounded-xl bg-white" />
      <div className="mx-auto mt-6 h-72 max-w-[1440px] rounded-xl bg-white" />
    </main>
  );
}
