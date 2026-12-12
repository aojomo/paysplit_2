'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject, TransitionEvent } from 'react';

const desktopLinks = [{ label: 'About PaySplit', href: '#home' }] as const;

const mobileItems: Array<{ label: string; href?: string }> = [
  { label: 'About PaySplit', href: '#home' },
  { label: 'Blog' },
  { label: 'Contact' },
  { label: 'Login' },
  { label: 'Get Started' },
] as const;

function MobileNavigation({
  isOpen,
  onClose,
  onTransitionEnd,
  closeButtonRef,
  panelRef,
  onLoginClick,
  onRegisterClick,
}: {
  isOpen: boolean;
  onClose: () => void;
  onTransitionEnd: (event: TransitionEvent<HTMLElement>) => void;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  panelRef: RefObject<HTMLElement | null>;
  onLoginClick: (trigger?: HTMLButtonElement) => void;
  onRegisterClick: (trigger?: HTMLButtonElement) => void;
}) {
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section
      aria-label="Mobile navigation"
      aria-modal="true"
      className={`fixed inset-0 z-[100] h-[100svh] w-screen overflow-y-auto bg-white text-[#101418] shadow-2xl transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0 ${
        isOpen ? 'translate-x-0' : 'translate-x-full delay-[160ms] motion-reduce:delay-0'
      }`}
      onTransitionEnd={onTransitionEnd}
      ref={panelRef}
      role="dialog"
      id="mobile-navigation"
    >
      <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col px-6 pb-10 pt-5 sm:px-10">
        <div className="flex items-center justify-between border-b border-black/10 pb-5">
          <Image
            alt="PaySplit logo"
            className="h-4 w-32"
            height={40}
            src="/icons/logo-dark.svg"
            width={580}
          />
          <button
            aria-label="Close navigation menu"
            className="flex size-11 items-center justify-center rounded-full text-[#101418] transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28a8f2]"
            onClick={onClose}
            ref={closeButtonRef}
            type="button"
          >
            <X aria-hidden="true" className="size-6" strokeWidth={1.8} />
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex flex-1 flex-col justify-center py-10">
          <ul className="space-y-2">
            {mobileItems.map((item, index) => (
              <li
                className={`transform transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
                key={item.label}
                style={{
                  transitionDelay: prefersReducedMotion
                    ? '0ms'
                    : isOpen
                      ? `${180 + index * 55}ms`
                      : `${index * 25}ms`,
                }}
              >
                {item.href ? (
                  <Link
                    className={`inline-flex min-h-14 items-center text-2xl font-medium tracking-tight transition-colors hover:text-[#1688ce] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28a8f2] sm:text-3xl ${
                      item.label === 'Get Started' ? 'text-[#1688ce]' : ''
                    }`}
                    href={item.href}
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>
                ) : item.label === 'Login' ? (
                  <button
                    className="inline-flex min-h-14 items-center text-2xl font-medium tracking-tight text-[#101418] transition-colors hover:text-[#1688ce] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28a8f2] sm:text-3xl"
                    onClick={() => onLoginClick()}
                    type="button"
                  >
                    Login
                  </button>
                ) : item.label === 'Get Started' ? (
                  <button
                    className="inline-flex min-h-14 items-center text-2xl font-medium tracking-tight text-[#1688ce] transition-colors hover:text-[#101418] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#28a8f2] sm:text-3xl"
                    onClick={() => onRegisterClick()}
                    type="button"
                  >
                    Get Started
                  </button>
                ) : (
                  <span className="inline-flex min-h-14 items-center text-2xl font-medium tracking-tight text-[#101418]/55 sm:text-3xl">
                    {item.label}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export function LandingNavbar({
  onLoginClick,
  onRegisterClick,
}: {
  onLoginClick: (trigger?: HTMLButtonElement) => void;
  onRegisterClick: (trigger?: HTMLButtonElement) => void;
}) {
  const [isMenuRendered, setIsMenuRendered] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const shouldRestoreFocusRef = useRef(false);
  const openLoginAfterMenuClosesRef = useRef(false);
  const openRegisterAfterMenuClosesRef = useRef(false);

  const closeMenu = useCallback(() => {
    shouldRestoreFocusRef.current = true;
    setIsMenuOpen(false);
  }, []);

  const openMenu = () => {
    setIsMenuRendered(true);
    window.requestAnimationFrame(() => setIsMenuOpen(true));
  };

  const openLoginFromMenu = () => {
    openLoginAfterMenuClosesRef.current = true;
    closeMenu();
  };

  const openRegisterFromMenu = () => {
    openRegisterAfterMenuClosesRef.current = true;
    closeMenu();
  };

  const finishMenuClose = useCallback(() => {
    setIsMenuRendered(false);
    if (openLoginAfterMenuClosesRef.current) {
      openLoginAfterMenuClosesRef.current = false;
      window.setTimeout(() => onLoginClick(menuButtonRef.current ?? undefined), 0);
    }
    if (openRegisterAfterMenuClosesRef.current) {
      openRegisterAfterMenuClosesRef.current = false;
      window.setTimeout(() => onRegisterClick(menuButtonRef.current ?? undefined), 0);
    }
  }, [onLoginClick, onRegisterClick]);

  useEffect(() => {
    if (!isMenuRendered) {
      if (shouldRestoreFocusRef.current) {
        menuButtonRef.current?.focus();
        shouldRestoreFocusRef.current = false;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusableItems = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled)',
      );
      const firstItem = focusableItems.item(0);
      const lastItem = focusableItems.item(focusableItems.length - 1);

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem?.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeMenu, isMenuRendered]);

  useEffect(() => {
    if (!isMenuRendered || isMenuOpen) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(finishMenuClose, reducedMotion ? 0 : 700);
    return () => window.clearTimeout(timeout);
  }, [finishMenuClose, isMenuOpen, isMenuRendered]);

  const handlePanelTransitionEnd = (event: TransitionEvent<HTMLElement>) => {
    if (event.target === event.currentTarget && event.propertyName === 'transform' && !isMenuOpen) {
      finishMenuClose();
    }
  };

  return (
    <>
      <header className="relative z-20 flex min-h-14 items-center justify-between px-5 text-[10px] font-medium min-[500px]:min-h-9 min-[500px]:text-[6px] min-[768px]:min-h-16 min-[768px]:px-7 min-[768px]:text-[10px] min-[900px]:min-h-[88px] min-[900px]:px-8 min-[900px]:text-sm">
        <Link
          aria-label="PaySplit home"
          className="flex w-fit items-center rounded-sm text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-blue"
          href="/"
        >
          <Image
            alt="PaySplit logo"
            className="h-3.75 w-30 min-[768px]:h-4 min-[768px]:w-36 min-[900px]:h-5 min-[900px]:w-40"
            height={40}
            src="/icons/logo.svg"
            width={580}
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-3 min-[500px]:flex min-[900px]:gap-6"
        >
          {desktopLinks.map((item) => (
            <Link
              className="rounded-sm px-1 py-2 text-landing-muted transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-landing-blue"
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          ))}
          <span className="cursor-default px-1 py-2 text-landing-muted">Blog</span>
          <span className="cursor-default px-1 py-2 text-landing-muted">Contact</span>
        </nav>

        <div className="flex items-center justify-self-end gap-2 min-[500px]:gap-2 min-[768px]:gap-3 min-[900px]:gap-4">
          <button
            className="hidden min-h-9 items-center gap-1 rounded-sm px-1 text-white transition-colors hover:text-landing-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-blue min-[500px]:inline-flex min-[500px]:min-h-6 min-[900px]:px-2"
            onClick={(event) => onLoginClick(event.currentTarget)}
            type="button"
          >
            Login <span aria-hidden="true">→</span>
          </button>
          <button
            className="hidden min-h-9 items-center justify-center gap-1 rounded-md bg-landing-blue px-2.5 font-semibold text-white no-underline transition duration-200 ease-out hover:bg-landing-blue/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:translate-y-px active:brightness-90 min-[500px]:inline-flex min-[500px]:min-h-6 min-[500px]:px-2 min-[900px]:min-h-9 min-[900px]:px-4"
            onClick={(event) => onRegisterClick(event.currentTarget)}
            type="button"
          >
            Get Started <span aria-hidden="true">→</span>
          </button>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label="Open navigation menu"
            className="flex size-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-landing-blue min-[500px]:hidden"
            onClick={openMenu}
            ref={menuButtonRef}
            type="button"
          >
            <Menu aria-hidden="true" className="size-5" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      {isMenuRendered && (
        <MobileNavigation
          closeButtonRef={closeButtonRef}
          isOpen={isMenuOpen}
          onClose={closeMenu}
          onTransitionEnd={handlePanelTransitionEnd}
          onLoginClick={openLoginFromMenu}
          onRegisterClick={openRegisterFromMenu}
          panelRef={panelRef}
        />
      )}
    </>
  );
}
