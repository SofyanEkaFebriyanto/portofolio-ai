import { useCallback, useEffect, useRef, useState } from 'react';
import { UI_COPY } from '../data/i18n';
import type { Locale } from '../data/types';

const STORAGE_KEY = 'noir-portfolio-lang';
const TRANSITION_DURATION_MS = 160;

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'id') return saved;
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  return 'en';
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const localeRef = useRef<Locale>(locale);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    localeRef.current = locale;
    document.documentElement.lang = locale;
    document.title = UI_COPY[locale].metaTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage write errors
    }
  }, [locale]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const setLocale = useCallback((next: Locale) => {
    if (localeRef.current === next) return;
    localeRef.current = next;
    setLocaleState(next);
    setIsTransitioning(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setIsTransitioning(false);
      timerRef.current = null;
    }, TRANSITION_DURATION_MS);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(localeRef.current === 'en' ? 'id' : 'en');
  }, [setLocale]);

  return {
    locale,
    setLocale,
    toggleLocale,
    isTransitioning,
  };
}
