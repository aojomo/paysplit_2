'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import { apiRequest } from '@/lib/api/client';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { BrandLogoLink } from './brand-logo-link';

const links = [
  ['Dashboard', '/dashboard'],
  ['Transactions', '/transactions'],
  ['My Wallet', '/wallets'],
  ['Split Rules', '/split-rules'],
] as const;

type CurrentUser = {
  firstName?: string | null;
  lastName?: string | null;
  email: string;
};

export function WorkspaceHeader({ active }: { active: 'split-rules' | 'settings' }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentUser = useQuery({
    queryKey: ['me'],
    queryFn: () => apiRequest<CurrentUser>('/auth/me'),
  });
  const fullName = [currentUser.data?.firstName, currentUser.data?.lastName]
    .filter(Boolean)
    .join(' ');
  const name = fullName || currentUser.data?.email || 'Account';

  const signOut = async () => {
    await getSupabaseBrowserClient().auth.signOut();
    router.replace('/');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-[#e8edf1] bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <BrandLogoLink href="/dashboard" />

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => {
            const selected = active === 'split-rules' && href === '/split-rules';
            return (
              <Link
                key={href}
                href={href}
                className={`border-b-2 px-1 py-2 text-sm ${
                  selected
                    ? 'border-[#28a8f2] font-semibold text-[#18212b]'
                    : 'border-transparent text-[#65717c] hover:text-[#18212b]'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="relative">
          <button
            type="button"
            className="rounded-full border border-[#e2e7eb] px-3 py-2 text-sm text-[#34414d]"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {name}
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full mt-2 grid min-w-44 rounded-lg border border-[#e4e9ed] bg-white p-1 shadow-lg">
              <Link
                className="rounded px-3 py-2 text-sm hover:bg-[#f4f8fb]"
                href="/settings"
              >
                Profile &amp; Settings
              </Link>
              <button
                className="rounded px-3 py-2 text-left text-sm hover:bg-[#f4f8fb]"
                onClick={() => void signOut()}
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>

      <nav aria-label="Mobile navigation" className="flex gap-5 overflow-x-auto px-4 pb-2 md:hidden">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="whitespace-nowrap text-xs text-[#65717c]">
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
