'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSiteSettings } from '@/context/SiteSettingsContext';
import Link from 'next/link';

export function CookieConsent() {
  const { settings, isLoading } = useSiteSettings();
  const version = settings.consentPolicyVersion || '1';
  const storageKey = `cookie-consent-v${version}`;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isLoading) return;

    let cancelled = false;
    const showIfNeeded = () => {
      if (cancelled) return;
      try {
        if (!localStorage.getItem(storageKey)) setVisible(true);
      } catch {
        setVisible(true);
      }
    };

    // LCP'yi etkilememek için banner'ı ilk boyamadan sonra göster
    const delayMs = 3500;
    const idle = window.requestIdleCallback?.(() => showIfNeeded(), { timeout: delayMs });
    const timer = idle === undefined ? window.setTimeout(showIfNeeded, delayMs) : undefined;

    return () => {
      cancelled = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [isLoading, storageKey]);

  const accept = useCallback(() => {
    try {
      localStorage.setItem(storageKey, new Date().toISOString());
      window.dispatchEvent(new CustomEvent('cookie-consent-accepted', { detail: { storageKey } }));
    } catch {
      /* ignore */
    }
    setVisible(false);
  }, [storageKey]);

  useEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.classList.remove('cookie-consent-open');
      return;
    }
    root.classList.add('cookie-consent-open');
    return () => root.classList.remove('cookie-consent-open');
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Çerez ve gizlilik"
      className="fixed inset-x-0 bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] z-[100] border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95 lg:bottom-0 [:is(html.lead-assistant-open)_&]:hidden"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-700 dark:text-slate-200">
          Deneyimi geliştirmek ve trafiği ölçmek için çerez ve benzeri teknolojiler kullanıyoruz. Devam ederek{' '}
          <Link href="/gizlilik" className="font-medium text-emerald-600 underline-offset-2 hover:underline dark:text-emerald-400">
            gizlilik politikamızı
          </Link>{' '}
          kabul etmiş olursunuz.
        </p>
        <button
          type="button"
          onClick={accept}
          className="touch-target min-h-11 shrink-0 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-700 dark:hover:bg-emerald-800"
        >
          Anladım
        </button>
      </div>
    </div>
  );
}
