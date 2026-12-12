'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { LoginModal } from '@/features/auth/components/login-modal';
import { RegistrationModal } from '@/features/auth/components/registration-modal';
import { HeroSection } from '@/features/landing/components/hero-section';
import { LandingNavbar } from '@/features/landing/components/landing-navbar';

type AuthView = 'login' | 'register';
type ApiHealthState = 'connecting' | 'slow' | 'failed' | null;

const API_HEALTH_TIMEOUT_MS = 12_000;
const API_HEALTH_SLOW_AFTER_MS = 2_500;

export function LandingExperience() {
  const [activeAuthView, setActiveAuthView] = useState<AuthView | null>(null);
  const pendingAuthViewRef = useRef<AuthView | null>(null);
  const backgroundRef = useRef<HTMLElement>(null);
  const loginButtonRef = useRef<HTMLButtonElement>(null);
  const registerButtonRef = useRef<HTMLButtonElement>(null);
  const [apiHealthState, setApiHealthState] = useState<ApiHealthState>(null);
  const [healthAttempt, setHealthAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
    const timeout = window.setTimeout(() => controller.abort(), API_HEALTH_TIMEOUT_MS);
    const connectingNotice = window.setTimeout(() => {
      if (active) setApiHealthState('connecting');
    }, 700);
    const slowNotice = window.setTimeout(() => {
      if (active) setApiHealthState('slow');
    }, API_HEALTH_SLOW_AFTER_MS);
    const clearStatusTimers = () => {
      window.clearTimeout(connectingNotice);
      window.clearTimeout(slowNotice);
      window.clearTimeout(timeout);
    };

    // Keep this anonymous request separate from apiRequest so it cannot start a user session.
    fetch(`${apiBase.replace(/\/$/, '')}/health`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Health request failed');
        const result: unknown = await response.json();
        if (
          !result ||
          typeof result !== 'object' ||
          !('status' in result) ||
          result.status !== 'ok'
        ) {
          throw new Error('Health response was not successful');
        }
        clearStatusTimers();
        if (!active) return;
        if (process.env.NODE_ENV !== 'production') {
          console.info('[PaySplit] API health check succeeded', result);
        }
        setApiHealthState(null);
      })
      .catch(() => {
        clearStatusTimers();
        if (active) setApiHealthState('failed');
      });

    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeout);
      clearStatusTimers();
    };
  }, [healthAttempt]);

  useEffect(() => {
    const url = new URL(window.location.href);
    const requestedView = url.searchParams.get('auth');
    if (requestedView !== 'login' && requestedView !== 'register') return;

    url.searchParams.delete('auth');
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    const frame = window.requestAnimationFrame(() => setActiveAuthView(requestedView));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const switchAuthView = useCallback((view: AuthView) => {
    pendingAuthViewRef.current = view;
    setActiveAuthView(null);
  }, []);

  const finishModalExit = useCallback(() => {
    const nextView = pendingAuthViewRef.current;
    pendingAuthViewRef.current = null;
    if (nextView) setActiveAuthView(nextView);
  }, []);

  return (
    <>
      <main className="min-h-svh bg-landing-background text-white" ref={backgroundRef}>
        <div className="flex min-h-svh w-full flex-col overflow-hidden bg-landing-background">
          <LandingNavbar
            onLoginClick={(trigger) => {
              loginButtonRef.current = trigger ?? null;
              pendingAuthViewRef.current = null;
              setActiveAuthView('login');
            }}
            onRegisterClick={(trigger) => {
              registerButtonRef.current = trigger ?? null;
              pendingAuthViewRef.current = null;
              setActiveAuthView('register');
            }}
          />
          <HeroSection />
        </div>
      </main>
      <LoginModal
        backgroundRef={backgroundRef}
        isOpen={activeAuthView === 'login'}
        onClose={() => setActiveAuthView(null)}
        onAfterExit={finishModalExit}
        onSwitchToRegistration={() => switchAuthView('register')}
        triggerRef={loginButtonRef}
      />
      <RegistrationModal
        backgroundRef={backgroundRef}
        isOpen={activeAuthView === 'register'}
        onClose={() => setActiveAuthView(null)}
        onAfterExit={finishModalExit}
        onSwitchToLogin={() => switchAuthView('login')}
        triggerRef={registerButtonRef}
      />
      {apiHealthState && (
        <div
          aria-live={apiHealthState === 'failed' ? 'assertive' : 'polite'}
          className="fixed bottom-4 left-1/2 z-40 flex w-[min(92vw,440px)] -translate-x-1/2 items-center justify-between gap-3 rounded-lg border border-white/15 bg-[#121a20]/95 px-4 py-3 text-sm text-white shadow-xl"
          role={apiHealthState === 'failed' ? 'alert' : 'status'}
        >
          <span>
            {apiHealthState === 'slow'
              ? 'Our server is taking a little longer to respond. The request is still in progress.'
              : apiHealthState === 'failed'
                ? "We couldn't reach the server. Check your internet connection and try again."
                : 'Connecting to PaySplit services…'}
          </span>
          {apiHealthState === 'failed' && (
            <button
              className="shrink-0 font-medium text-[#55b9ff] underline underline-offset-2"
              onClick={() => {
                setApiHealthState(null);
                setHealthAttempt((attempt) => attempt + 1);
              }}
              type="button"
            >
              Retry
            </button>
          )}
        </div>
      )}
    </>
  );
}
