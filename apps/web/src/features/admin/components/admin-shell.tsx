'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { Bell, Search } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { adminRequest } from '../admin-client';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';

const links = [['Overview', '/admin'], ['Manage Users', '/admin/users'], ['Settings', '/admin/settings']] as const;
export function AdminShell({ children }: { children: ReactNode }) {
  const path = usePathname(); const router = useRouter();
  const session = useQuery({ queryKey: ['admin-session'], queryFn: () => adminRequest<{ id: string; email: string; firstName: string | null; lastName: string | null }>('/admin/session'), retry: false });
  useEffect(() => { if (session.isError) router.replace('/admin/login'); }, [session.isError, router]);
  async function signOut() { await getSupabaseBrowserClient().auth.signOut(); router.replace('/admin/login'); }
  if (session.isPending || session.isError) return <div className="grid min-h-screen place-items-center bg-[#f8fafc] text-sm text-[#64748b]">{session.isError ? 'Redirecting to administrator sign in…' : 'Loading administrator workspace…'}</div>;
  const name = [session.data.firstName, session.data.lastName].filter(Boolean).join(' ') || session.data.email;
  return <div className="min-h-screen bg-[#f8fafc] text-[#18212b]">
    <header className="sticky top-0 z-30 flex h-[58px] items-center justify-between border-b border-[#e6ebef] bg-white px-4 md:px-7">
      <BrandLogoLink href="/admin" />
      <nav className="absolute left-1/2 hidden h-full -translate-x-1/2 items-center gap-1 md:flex">{links.map(([label, href])=><Link key={href} href={href} className={`flex h-full items-center border-b-2 px-3 text-xs ${path === href || (href === '/admin/users' && path.startsWith(href)) ? 'border-[#31a8f4] font-semibold text-[#18212b]' : 'border-transparent text-[#58636e]'}`}>{label}</Link>)}</nav>
      <div className="flex items-center gap-2"><button aria-label="Search" className="rounded-full border border-[#e6ebef] p-2"><Search size={15}/></button><button aria-label="Notifications" className="rounded-full border border-[#e6ebef] p-2"><Bell size={15}/></button><button onClick={()=>void signOut()} title="Sign out" className="max-w-[120px] truncate rounded-full border border-[#e6ebef] px-3 py-2 text-xs">{name}</button></div>
    </header>
    <nav className="flex gap-2 overflow-auto border-b border-[#e6ebef] bg-white px-4 py-2 md:hidden">{links.map(([label, href])=><Link key={href} href={href} className="whitespace-nowrap px-2 py-1 text-xs">{label}</Link>)}</nav>
    <main className="mx-auto max-w-[1440px] px-3 py-5 md:px-5 lg:px-7">{children}</main>
  </div>;
}
