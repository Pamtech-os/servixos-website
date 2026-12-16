'use client';

import { useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useMemo, useTransition, type ReactNode } from 'react';

import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, localeInfo, type Locale } from '@/i18n/config';
import type { ClientDictionary } from '@/i18n/dictionaries/en';

type LanguageContextValue = {
  locale: Locale;
  t: ClientDictionary;
  setLocale: (locale: Locale) => void;
  isChanging: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  locale,
  dictionary,
  children,
}: Readonly<{ locale: Locale; dictionary: ClientDictionary; children: ReactNode }>) {
  const router = useRouter();
  const [isChanging, startTransition] = useTransition();

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
      // The server renders the page again in the new language; scroll position and
      // form state stay as they are.
      startTransition(() => router.refresh());
    },
    [locale, router]
  );

  const value = useMemo(
    () => ({ locale, t: dictionary, setLocale, isChanging }),
    [locale, dictionary, setLocale, isChanging]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useI18n must be used inside LanguageProvider');
  return context;
}

export function useLocaleInfo() {
  return localeInfo[useI18n().locale];
}
