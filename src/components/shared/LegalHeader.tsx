import { localeInfo, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { format, formatDate } from '@/i18n/format';

// Shared top of the legal pages: title, localized date, and, outside English,
// a note that the English text is the one that applies.
export default function LegalHeader({
  title,
  lastUpdated,
  locale,
  t,
}: Readonly<{ title: string; lastUpdated: Date; locale: Locale; t: Dictionary }>) {
  return (
    <>
      <h1 className='font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl'>
        {title}
      </h1>
      <p className='mt-3 text-sm'>
        {format(t.legal.lastUpdated, {
          date: formatDate(lastUpdated, localeInfo[locale].htmlLang),
        })}
      </p>
      {locale !== 'en' ? (
        <p className='mt-4 rounded-xl border bg-muted/40 px-4 py-3 text-sm'>
          {t.legal.translationNotice}
        </p>
      ) : null}
    </>
  );
}
