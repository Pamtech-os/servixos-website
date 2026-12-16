'use client';

import { useI18n } from '@/i18n/LanguageProvider';
import { setCookieConsent } from '@/lib/cookie-consent';

export default function CookieSettingsButton() {
  const { t } = useI18n();

  return (
    <button
      type='button'
      onClick={() => setCookieConsent(null)}
      className='text-xs text-muted-foreground transition-colors hover:text-foreground'
    >
      {t.footer.cookieSettings}
    </button>
  );
}
