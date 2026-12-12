'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Session } from '@supabase/supabase-js';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { FieldGroup } from '@/components/ui/field-group';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  recoveryEmailSchema,
  resetPasswordSchema,
  type RecoveryEmailValues,
  type ResetPasswordValues,
} from '@/features/auth/schemas/recovery.schema';

export default function RecoverPage() {
  const router = useRouter();
  const [recovery, setRecovery] = useState(false);
  const [updated, setUpdated] = useState(false);
  const emailForm = useForm<RecoveryEmailValues>({
    resolver: zodResolver(recoveryEmailSchema),
    defaultValues: { email: '' },
  });
  const passwordForm = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  });

  // A Supabase recovery session switches this route from requesting a link to setting a password.
  useEffect(() => {
    getSupabaseBrowserClient()
      .auth.getSession()
      .then(({ data }: { data: { session: Session | null } }) => setRecovery(!!data.session));
  }, []);
  const send = emailForm.handleSubmit(async ({ email }) => {
    try {
      const { error } = await getSupabaseBrowserClient().auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/auth/callback?next=/recover',
      });
      if (error) throw error;
      emailForm.setError('root.server', {
        message: 'If the address is registered, password reset instructions will arrive by email.',
      });
    } catch (e) {
      emailForm.setError('root.server', {
        message: e instanceof Error ? e.message : 'A reset link could not be sent.',
      });
    }
  });

  // Sign out after the password changes so the user signs in with their new credentials.
  const update = passwordForm.handleSubmit(async ({ password }) => {
    try {
      const { error } = await getSupabaseBrowserClient().auth.updateUser({ password });
      if (error) throw error;
      await getSupabaseBrowserClient().auth.signOut();
      setUpdated(true);
      router.replace('/?auth=login&password_updated=1');
    } catch (e) {
      passwordForm.setError('root.server', {
        message: e instanceof Error ? e.message : 'Password could not be updated.',
      });
    }
  });

  return (
    <main className="mx-auto min-h-screen w-full max-w-[540px] px-4 py-5 sm:px-6 sm:py-8 [&>.brand]:mb-[38px]">
      {/* Brand navigation back to the public landing page. */}
      <Link
        className="inline-block text-xl font-bold tracking-[-.04em] text-accent no-underline"
        href="/"
      >
        PaySplit
      </Link>
      <Card>
        {/* The form state determines which recovery action is available. */}
        <p className="text-[.8rem] font-bold uppercase tracking-[.12em] text-accent">
          Account recovery
        </p>
        <h1 className="my-[18px] max-w-[680px] text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04] tracking-[-.05em]">
          {recovery ? 'Choose a new password' : 'Reset password'}
        </h1>
        {updated ? (
          <p className="text-[.92rem] text-accent" role="status">
            Password updated. Sign in with your new password.
          </p>
        ) : recovery ? (
          <>
            <p className="text-muted">Choose a new password for your account.</p>
            <form className="mt-6 grid gap-[9px]" onSubmit={update} noValidate>
              <FieldGroup>
                <Label htmlFor="password">New password</Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  {...passwordForm.register('password')}
                />
                {passwordForm.formState.errors.password && (
                  <p className="text-[.9rem] text-danger">
                    {passwordForm.formState.errors.password.message}
                  </p>
                )}
              </FieldGroup>
              <FieldGroup>
                <Label htmlFor="confirmPassword">Confirm password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  {...passwordForm.register('confirmPassword')}
                />
                {passwordForm.formState.errors.confirmPassword && (
                  <p className="text-[.9rem] text-danger">
                    {passwordForm.formState.errors.confirmPassword.message}
                  </p>
                )}
              </FieldGroup>
              {passwordForm.formState.errors.root?.server && (
                <p className="text-[.9rem] text-danger" role="alert">
                  {passwordForm.formState.errors.root.server.message}
                </p>
              )}
              <Button disabled={passwordForm.formState.isSubmitting}>Update password</Button>
            </form>
          </>
        ) : (
          <>
            <p className="text-muted">
              Supabase will send a recovery link if the address is registered.
            </p>
            <form className="mt-6 grid gap-[9px]" onSubmit={send} noValidate>
              <FieldGroup>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  {...emailForm.register('email')}
                />
                {emailForm.formState.errors.email && (
                  <p className="text-[.9rem] text-danger">
                    {emailForm.formState.errors.email.message}
                  </p>
                )}
              </FieldGroup>
              {emailForm.formState.errors.root?.server && (
                <p className="text-[.92rem] text-accent" role="status">
                  {emailForm.formState.errors.root.server.message}
                </p>
              )}
              <Button disabled={emailForm.formState.isSubmitting}>Send reset link</Button>
            </form>
          </>
        )}
        <p className="mt-[22px] flex flex-col gap-[13px] text-[.92rem] text-muted [&_a]:font-semibold [&_a]:text-accent">
          <Link href="/?auth=login">Return to sign in</Link>
        </p>
      </Card>
    </main>
  );
}
