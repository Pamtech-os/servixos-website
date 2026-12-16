import { cookies } from 'next/headers';

import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { serverOnlySections, type ClientDictionary, type Dictionary } from '@/i18n/dictionaries/en';

// Visitors get English until they pick another language, which is then kept in a cookie.
export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : defaultLocale;
}

export function toClientDictionary(dictionary: Dictionary): ClientDictionary {
  const copy: Partial<Dictionary> = { ...dictionary };
  for (const key of serverOnlySections) delete copy[key];
  return copy as ClientDictionary;
}

export async function getI18n() {
  const locale = await getLocale();
  return { locale, t: getDictionary(locale) };
}
