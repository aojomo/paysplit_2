'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { getSupabaseBrowserClient, setRememberSession } from '@/lib/supabase/client';
import { apiRequest } from '@/lib/api/client';
import { signInSchema, type SignInValues } from '@/features/auth/schemas/sign-in.schema';

type LoginModalProps = {
  isOpen: boolean;
  backgroundRef: RefObject<HTMLElement | null>;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onSwitchToRegistration: () => void;
  onAfterExit: () => void;
};

type BackgroundState = {
  wasInert: boolean;
  previousAriaHidden: string | null;
  previousOverflow: string;
};

export function LoginModal({
  isOpen,
  backgroundRef,
  triggerRef,
  onClose,
  onSwitchToRegistration,
  onAfterExit,
}: LoginModalProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const backgroundStateRef = useRef<BackgroundState | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [notice, setNotice] = useState('');

  const form = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  });

  const restorePage = useCallback(() => {
    const previousState = backgroundStateRef.current;
    if (backgroundRef.current) {
      backgroundRef.current.inert = previousState?.wasInert ?? false;
      if (previousState?.previousAriaHidden === null || !previousState) {
        backgroundRef.current.removeAttribute('aria-hidden');
      } else {
        backgroundRef.current.setAttribute('aria-hidden', previousState.previousAriaHidden);
      }
    }
    document.body.style.overflow = previousState?.previousOverflow ?? '';
    backgroundStateRef.current = null;
    triggerRef.current?.focus();
  }, [backgroundRef, triggerRef]);

  useEffect(() => {
    if (!isOpen) return;

    const background = backgroundRef.current;
    if (!backgroundStateRef.current) {
      backgroundStateRef.current = {
        wasInert: background?.inert ?? false,
        previousAriaHidden: background?.getAttribute('aria-hidden') ?? null,
        previousOverflow: document.body.style.overflow,
      };
    }

    if (background) {
      background.inert = true;
      background.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = 'hidden';
    emailRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (form.formState.isSubmitting) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not(:disabled), a[href], input:not(:disabled)',
      );
      const tabbable = Array.from(focusable).filter((element) => element.tabIndex >= 0);
      const first = tabbable.at(0);
      const last = tabbable.at(-1);

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [backgroundRef, form.formState.isSubmitting, isOpen, onClose]);

  useEffect(() => () => restorePage(), [restorePage]);

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const callbackError = params.get('error');
    const passwordUpdated = params.has('password_updated');
    if (!callbackError && !passwordUpdated) return;

    if (callbackError) {
      form.setError('root.server', {
        message:
          callbackError === 'auth_not_configured'
            ? 'Authentication is not configured yet. Please try again later.'
            : 'Authentication could not be completed. Please try again.',
      });
    }
    const noticeFrame = passwordUpdated
      ? window.requestAnimationFrame(() =>
          setNotice('Password updated. Sign in with your new password.'),
        )
      : null;

    params.delete('error');
    params.delete('password_updated');
    const search = params.toString();
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`,
    );
    return () => {
      if (noticeFrame !== null) window.cancelAnimationFrame(noticeFrame);
    };
  }, [form, isOpen]);

  const submit = form.handleSubmit(async (values) => {
    try {
      setRememberSession(rememberMe);
      const { error } = await getSupabaseBrowserClient().auth.signInWithPassword(values);
      if (error) throw error;

      // The API verifies the Supabase access token before the authenticated redirect.
      await apiRequest('/auth/me');
      onClose();
      router.replace('/dashboard');
    } catch (error) {
      form.setError('root.server', {
        message: error instanceof Error ? error.message : 'Sign in could not be completed.',
      });
    }
  });

  const closeIfIdle = () => {
    if (!form.formState.isSubmitting) onClose();
  };

  const animationTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <AnimatePresence
      onExitComplete={() => {
        restorePage();
        onAfterExit();
      }}
    >
      {isOpen && (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-black/65 px-4 py-[max(16px,env(safe-area-inset-top))] backdrop-blur-[5px] sm:px-6"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeIfIdle();
          }}
          transition={animationTransition}
        >
          <motion.section
            animate={{ opacity: 1, y: 0, scale: 1 }}
            aria-labelledby="login-title"
            aria-modal="true"
            className="relative my-auto w-full max-w-[404px] rounded-[16px] bg-white px-5 pb-5 pt-4 text-[#111418] shadow-[0_20px_70px_rgba(0,0,0,0.32)] sm:px-7 sm:pb-6 sm:pt-5"
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 34, scale: 0.985 }}
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 64, scale: 0.985 }}
            ref={dialogRef}
            role="dialog"
            transition={animationTransition}
          >
            <button
              aria-label="Close login dialog"
              className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full text-[#617080] transition-colors hover:bg-black/5 hover:text-[#111418] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-landing-blue disabled:opacity-50 sm:right-4 sm:top-4"
              disabled={form.formState.isSubmitting}
              onClick={closeIfIdle}
              type="button"
            >
              <X aria-hidden="true" className="size-4" strokeWidth={1.8} />
            </button>

            <div className="mx-auto flex size-8 items-center justify-center">
              <Image
                alt=""
                aria-hidden="true"
                className="size-7"
                height={48}
                src="/icons/logo-black.svg"
                width={48}
              />
            </div>
            <h1
              className="mt-1 text-center text-[22px] font-semibold leading-7 tracking-[-0.02em]"
              id="login-title"
            >
              Welcome back!
            </h1>
            <p className="mt-1 text-center text-[14px] leading-5 text-[#7b8793]">
              Please enter your details, to log in to your account!
            </p>

            <form className="mt-5 grid gap-3" noValidate onSubmit={submit}>
              <fieldset className="contents" disabled={form.formState.isSubmitting}>
                <div className="grid gap-1.5">
                  <label className="text-[14px] font-medium text-[#394656]" htmlFor="login-email">
                    Email
                  </label>
                  <Input
                    autoComplete="email"
                    autoFocus
                    className="min-h-[48px] rounded-[8px] border-[#dfe5eb] px-3 py-2 text-[16px] placeholder:text-[#98a3af] focus:border-landing-blue focus:outline-2 focus:outline-[#28a8f233]"
                    id="login-email"
                    placeholder="Enter your email"
                    type="email"
                    aria-describedby={form.formState.errors.email ? 'login-email-error' : undefined}
                    aria-invalid={!!form.formState.errors.email}
                    {...form.register('email')}
                    ref={(element) => {
                      emailRef.current = element;
                      form.register('email').ref(element);
                    }}
                  />
                  {form.formState.errors.email && (
                    <p className="text-[13px] text-danger" id="login-email-error">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-1.5">
                  <label
                    className="text-[14px] font-medium text-[#394656]"
                    htmlFor="login-password"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      autoComplete="current-password"
                      className="min-h-[48px] rounded-[8px] border-[#dfe5eb] px-3 py-2 pr-11 text-[16px] placeholder:text-[#98a3af] focus:border-landing-blue focus:outline-2 focus:outline-[#28a8f233]"
                      id="login-password"
                      placeholder="••••••••"
                      type={showPassword ? 'text' : 'password'}
                      {...form.register('password')}
                      aria-describedby={
                        form.formState.errors.password ? 'login-password-error' : undefined
                      }
                      aria-invalid={!!form.formState.errors.password}
                    />
                    <button
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-2 flex w-8 items-center justify-center rounded-sm text-[#667382] hover:text-[#111418] focus-visible:outline-2 focus-visible:outline-landing-blue"
                      onClick={() => setShowPassword((visible) => !visible)}
                      type="button"
                    >
                      {showPassword ? (
                        <EyeOff aria-hidden="true" className="size-4" strokeWidth={1.8} />
                      ) : (
                        <Eye aria-hidden="true" className="size-4" strokeWidth={1.8} />
                      )}
                    </button>
                  </div>
                  {form.formState.errors.password && (
                    <p className="text-[13px] text-danger" id="login-password-error">
                      {form.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[13px]">
                  <label className="inline-flex min-h-6 cursor-pointer items-center gap-1.5 text-[#4d5967]">
                    <input
                      checked={rememberMe}
                      className="size-3.5 rounded border-[#c4ccd5] accent-landing-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-blue"
                      onChange={(event) => setRememberMe(event.target.checked)}
                      type="checkbox"
                    />
                    Remember me for 30 days
                  </label>
                  <Link
                    className="min-h-6 rounded-sm py-1 text-[#168fd4] hover:underline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-landing-blue"
                    href="/recover"
                    onClick={(event) => {
                      if (form.formState.isSubmitting) {
                        event.preventDefault();
                        return;
                      }
                      onClose();
                    }}
                    tabIndex={form.formState.isSubmitting ? -1 : 0}
                  >
                    Forgot password?
                  </Link>
                </div>
              </fieldset>

              {form.formState.errors.root?.server && (
                <p className="text-[14px] text-danger" role="alert">
                  {form.formState.errors.root.server.message}
                </p>
              )}

              <Button
                className="min-h-[48px] rounded-[8px] bg-landing-blue text-[15px] font-medium transition-colors hover:bg-landing-blue/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111418] active:translate-y-px disabled:cursor-wait"
                disabled={form.formState.isSubmitting}
                type="submit"
              >
                {form.formState.isSubmitting ? 'Signing in…' : 'Confirm'}
              </Button>
            </form>

            {notice && (
              <p className="mt-3 text-center text-[13px] text-[#16834a]" role="status">
                {notice}
              </p>
            )}
            <p className="mt-4 text-center text-[13px] text-[#778391]">
              Don&apos;t have an account?{' '}
              <button
                className="rounded-sm text-[#168fd4] hover:underline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-landing-blue"
                disabled={form.formState.isSubmitting}
                onClick={onSwitchToRegistration}
                type="button"
              >
                Create One
              </button>
            </p>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
