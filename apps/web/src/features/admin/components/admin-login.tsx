'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { getSupabaseBrowserClient, setRememberSession } from '@/lib/supabase/client';
import { adminRequest } from '../admin-client';
import { BrandLogoLink } from '@/features/shared/components/brand-logo-link';

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      const { error: authError } = await getSupabaseBrowserClient().auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      await adminRequest('/admin/session');
      router.replace('/admin');
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'Sign in could not be completed.';
      setError(message.includes('administrator') || message.includes('Forbidden') ? 'This account does not have administrator access.' : message);
      if (message.includes('administrator') || message.includes('Forbidden')) await getSupabaseBrowserClient().auth.signOut();
    } finally { setBusy(false); }
  }

  return <main className="min-h-screen bg-white text-[#18212b]">
    <header className="flex h-[54px] items-center border-b border-[#e8edf1] px-5"><BrandLogoLink href="/" /></header>
    <section className="mx-auto flex min-h-[calc(100vh-54px)] max-w-[390px] flex-col justify-center px-4 pb-16">
      <h1 className="text-center text-[19px] font-semibold">Welcome back!</h1>
      <p className="mt-1 text-center text-sm text-[#687686]">Please enter your details, to log in to your account</p>
      <form onSubmit={submit} className="mt-6 space-y-3">
        <label className="block text-xs font-medium">Email<input required type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" className="mt-1 w-full rounded-lg border border-[#d4dce5] px-3 py-3 text-sm outline-none focus:border-[#31a8f4]"/></label>
        <label className="block text-xs font-medium">Password<span className="relative mt-1 block"><input required type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="******" className="w-full rounded-lg border border-[#d4dce5] px-3 py-3 pr-10 text-sm outline-none focus:border-[#31a8f4]"/><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-3 top-3 text-[#58636e]">{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label>
        <div className="flex items-center justify-between py-1 text-xs"><label className="flex items-center gap-2"><input type="checkbox" checked={remember} onChange={(event) => { setRemember(event.target.checked); setRememberSession(event.target.checked); }}/>Remember for 30 days</label><Link className="text-[#168ff0]" href="/recover">Forgot password</Link></div>
        {error && <p role="alert" className="rounded-md bg-red-50 p-2 text-sm text-red-700">{error}</p>}
        <div className="border-t border-[#e8edf1] pt-4"><button disabled={busy} className="w-full rounded-lg bg-[#31a8f4] py-3 text-sm font-medium text-white disabled:opacity-60">{busy ? 'Confirming…' : 'Confirm'}</button></div>
      </form>
    </section>
  </main>;
}
