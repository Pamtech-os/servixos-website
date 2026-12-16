export const locales = ['en', 'fr', 'es', 'pt', 'de', 'zh', 'ar', 'yo', 'ha', 'ig'] as const;

export type Locale = (typeof locales)[number];

// English is the most widely understood, so it's what every visitor sees first.
export const defaultLocale: Locale = 'en';

export const LOCALE_COOKIE = 'locale';
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

type LocaleInfo = {
  // Shown in the language picker, in the language itself so speakers can find it.
  nativeName: string;
  // BCP 47 tag for <html lang> and date formatting.
  htmlLang: string;
  dir: 'ltr' | 'rtl';
  // Open Graph locale.
  ogLocale: string;
};

export const localeInfo: Record<Locale, LocaleInfo> = {
  en: { nativeName: 'English', htmlLang: 'en', dir: 'ltr', ogLocale: 'en_US' },
  fr: { nativeName: 'Français', htmlLang: 'fr', dir: 'ltr', ogLocale: 'fr_FR' },
  es: { nativeName: 'Español', htmlLang: 'es', dir: 'ltr', ogLocale: 'es_ES' },
  pt: { nativeName: 'Português', htmlLang: 'pt', dir: 'ltr', ogLocale: 'pt_BR' },
  de: { nativeName: 'Deutsch', htmlLang: 'de', dir: 'ltr', ogLocale: 'de_DE' },
  zh: { nativeName: '简体中文', htmlLang: 'zh-Hans', dir: 'ltr', ogLocale: 'zh_CN' },
  ar: { nativeName: 'العربية', htmlLang: 'ar', dir: 'rtl', ogLocale: 'ar_AR' },
  yo: { nativeName: 'Yorùbá', htmlLang: 'yo', dir: 'ltr', ogLocale: 'yo_NG' },
  ha: { nativeName: 'Hausa', htmlLang: 'ha', dir: 'ltr', ogLocale: 'ha_NG' },
  ig: { nativeName: 'Igbo', htmlLang: 'ig', dir: 'ltr', ogLocale: 'ig_NG' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
