'use client';

import { useState } from 'react';

import { Loader2, MailCheck, MailX } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

import { ContactLink } from '@/components/shared/LegalContent';
import { rich } from '@/i18n/format';
import { useI18n } from '@/i18n/LanguageProvider';
import { unsubscribeFromWaitlist, WaitlistError, type WaitlistErrorCode } from '@/lib/waitlist';

type UnsubscribeStatus = 'idle' | 'submitting' | 'success' | 'error';

const iconClassName =
  'mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg text-primary-foreground';
const headingClassName = 'font-display text-2xl font-bold md:text-3xl';

export default function UnsubscribeCard() {
  const token = useSearchParams().get('token');
  const { t, locale } = useI18n();
  const [status, setStatus] = useState<UnsubscribeStatus>('idle');
  const [error, setError] = useState<{ code: WaitlistErrorCode; serverMessage?: string } | null>(
    null
  );

  // Waits for a click because email scanners open links automatically.
  const handleUnsubscribe = async () => {
    if (!token) return;
    setStatus('submitting');

    try {
      await unsubscribeFromWaitlist(token);
      setStatus('success');
    } catch (caught) {
      setError(
        caught instanceof WaitlistError
          ? { code: caught.code, serverMessage: caught.serverMessage }
          : { code: 'generic' }
      );
      setStatus('error');
    }
  };

  if (!token) {
    return (
      <>
        <div className={iconClassName}>
          <MailX size={26} />
        </div>
        <h1 className={headingClassName}>{t.unsubscribe.noTokenTitle}</h1>
        <p className='mt-3 text-muted-foreground'>
          {rich(t.unsubscribe.noTokenText, { email: <ContactLink /> })}
        </p>
      </>
    );
  }

  if (status === 'success') {
    return (
      <div role='status' aria-live='polite'>
        <div className={iconClassName}>
          <MailCheck size={26} />
        </div>
        <h1 className={headingClassName}>{t.unsubscribe.successTitle}</h1>
        <p className='mt-3 text-muted-foreground'>{t.unsubscribe.successText}</p>
      </div>
    );
  }

  const isSubmitting = status === 'submitting';

  return (
    <>
      <div className={iconClassName}>
        <MailX size={26} />
      </div>
      <h1 className={headingClassName}>{t.unsubscribe.title}</h1>
      <p className='mt-3 text-muted-foreground'>{t.unsubscribe.text}</p>

      {status === 'error' && error ? (
        <p
          role='alert'
          className='mt-5 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive dark:text-red-300'
        >
          {/* The API answers in English, so only English visitors see its own wording. */}
          {(locale === 'en' && error.serverMessage) || t.unsubscribe.errors[error.code]}{' '}
          {rich(t.unsubscribe.errorSuffix, { email: <ContactLink /> })}
        </p>
      ) : null}

      <button
        type='button'
        onClick={handleUnsubscribe}
        disabled={isSubmitting}
        className='gradient-bg mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-80'
      >
        {isSubmitting ? (
          <>
            <Loader2 size={18} className='animate-spin' /> {t.unsubscribe.submitting}
          </>
        ) : (
          t.unsubscribe.button
        )}
      </button>
    </>
  );
}
