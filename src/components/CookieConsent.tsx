'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';

import { bold, rich } from '@/i18n/format';
import { useI18n } from '@/i18n/LanguageProvider';
import {
  getCookieConsent,
  setCookieConsent,
  subscribeToCookieConsent,
} from '@/lib/cookie-consent';
import { disableMetaPixel, enableMetaPixel, META_PIXEL_ID } from '@/lib/meta-pixel';

const buttonClassName =
  'flex-1 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted';

export default function CookieConsent() {
  const { t } = useI18n();
  // undefined until hydrated, because the server can't know the visitor's choice.
  const consent = useSyncExternalStore(subscribeToCookieConsent, getCookieConsent, () => undefined);

  // The URL here holds a personal unsubscribe token, which must not reach Meta.
  const isUnsubscribePage = usePathname() === '/unsubscribe';

  useEffect(() => {
    if (consent === undefined || isUnsubscribePage) return;
    if (consent === 'granted') enableMetaPixel();
    else disableMetaPixel();
  }, [consent, isUnsubscribePage]);

  // The pixel is the only non-essential cookie, so without it there's nothing to ask.
  if (!META_PIXEL_ID || consent !== null) return null;

  return (
    <div
      role='region'
      aria-label={t.cookieConsent.label}
      className='fixed inset-x-4 bottom-4 z-60 rounded-2xl border bg-card p-5 text-card-foreground shadow-lg md:left-6 md:right-24 md:bottom-6 md:flex md:items-center md:gap-6'
    >
      <p className='text-sm leading-relaxed text-muted-foreground'>
        {rich(t.cookieConsent.text, { b: bold })}{' '}
        <Link href='/privacy#cookies' className='font-medium text-primary hover:underline'>
          {t.cookieConsent.learnMore}
        </Link>
      </p>
      <div className='mt-4 flex shrink-0 gap-3 md:mt-0'>
        <button
          type='button'
          onClick={() => setCookieConsent('denied')}
          className={buttonClassName}
        >
          {t.cookieConsent.decline}
        </button>
        <button
          type='button'
          onClick={() => setCookieConsent('granted')}
          className={buttonClassName}
        >
          {t.cookieConsent.accept}
        </button>
      </div>
    </div>
  );
}
