import type { Locale } from '@/i18n/config';

import ar from './ar';
import de from './de';
import en, { type Dictionary } from './en';
import es from './es';
import fr from './fr';
import ha from './ha';
import ig from './ig';
import pt from './pt';
import yo from './yo';
import zh from './zh';

export type { Dictionary };

// Imported on the server only: the layout hands the one active dictionary to
// the browser, so visitors never download the other nine languages.
const dictionaries: Record<Locale, Dictionary> = { en, fr, es, pt, de, zh, ar, yo, ha, ig };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
