'use client';

import type { FormEvent } from 'react';
import { useId, useRef, useState } from 'react';

import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Loader2,
  Mail,
  MailCheck,
  PartyPopper,
  Sparkles,
} from 'lucide-react';

import { waitlistPersonaValues, type WaitlistPersonaValue } from '@/content/home';
import { format, rich } from '@/i18n/format';
import { useI18n } from '@/i18n/LanguageProvider';
import { trackWaitlistLead } from '@/lib/meta-pixel';
import { cn } from '@/lib/utils';
import {
  EMAIL_MAX_LENGTH,
  FIRST_NAME_MAX_LENGTH,
  joinWaitlist,
  validateWaitlistSignup,
  WaitlistError,
  type WaitlistErrorCode,
  type WaitlistValidationError,
} from '@/lib/waitlist';

type WaitlistSectionProps = {
  // Use 'page' on the dedicated /waitlist route so the headline is the page's h1.
  variant?: 'section' | 'page';
};

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

// Kept as codes so the message follows the visitor if they switch language.
type FormError =
  | { kind: 'validation'; code: WaitlistValidationError }
  | { kind: 'api'; code: WaitlistErrorCode; serverMessage?: string };

const inputClassName =
  'w-full rounded-xl border bg-background/70 px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60 md:text-[15px]';

export default function WaitlistSection({ variant = 'section' }: WaitlistSectionProps) {
  const formId = useId();
  const { t, locale } = useI18n();
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [formError, setFormError] = useState<FormError | null>(null);
  const [submittedName, setSubmittedName] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [alreadyJoined, setAlreadyJoined] = useState(false);
  // State updates are async, so a ref blocks a second submit fired before re-render.
  const isSubmittingRef = useRef(false);

  const isPage = variant === 'page';
  const Heading = isPage ? 'h1' : 'h2';
  const isSubmitting = status === 'submitting';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const signup = {
      firstName: String(formData.get('firstName') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      persona: String(formData.get('persona') ?? '') as WaitlistPersonaValue | '',
    };

    const validationError = validateWaitlistSignup(signup);
    if (validationError) {
      setFormError({ kind: 'validation', code: validationError });
      setStatus('error');
      return;
    }

    const showSuccess = (message: string, isExisting: boolean) => {
      form.reset();
      setSubmittedName(signup.firstName);
      setSuccessMessage(message);
      setAlreadyJoined(isExisting);
      setStatus('success');
    };

    // Honeypot filled in: likely a bot, so pretend it worked without sending anything.
    if (String(formData.get('company') ?? '') !== '') {
      showSuccess('', false);
      return;
    }

    isSubmittingRef.current = true;
    setStatus('submitting');
    setFormError(null);

    try {
      const result = await joinWaitlist({ ...signup, persona: signup.persona as WaitlistPersonaValue });
      showSuccess(result.message, result.alreadyJoined);
      // Only new signups count as conversions, not repeat emails or the honeypot path.
      if (!result.alreadyJoined) trackWaitlistLead();
    } catch (error) {
      setFormError(
        error instanceof WaitlistError
          ? { kind: 'api', code: error.code, serverMessage: error.serverMessage }
          : { kind: 'api', code: 'generic' }
      );
      setStatus('error');
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const getErrorMessage = (error: FormError) => {
    if (error.kind === 'validation') {
      const max = error.code === 'firstNameTooLong' ? FIRST_NAME_MAX_LENGTH : EMAIL_MAX_LENGTH;
      return format(t.waitlist.errors[error.code], { max });
    }
    // The API answers in English, so only English visitors see its own wording.
    if (locale === 'en' && error.serverMessage) return error.serverMessage;
    return t.waitlist.errors[error.code];
  };

  return (
    <section
      id='waitlist'
      className={cn(
        'relative scroll-mt-24 overflow-hidden',
        isPage ? 'hero-gradient min-h-screen pt-28 pb-20 md:pt-32 lg:pt-36' : 'py-20 md:py-32'
      )}
    >
      <div className='pointer-events-none absolute -left-48 -top-6 h-[32rem] w-[32rem] glow-orb' />
      <div className='pointer-events-none absolute -right-48 -bottom-16 h-[32rem] w-[32rem] glow-orb glow-orb-secondary' />

      <div className='container relative z-10 mx-auto px-4'>
        <div
          className={cn(
            'mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16',
            !isPage && 'rounded-3xl border bg-card/60 p-6 card-shadow sm:p-10 lg:p-14'
          )}
        >
          <m.div
            className='flex flex-col items-center text-center lg:items-start lg:text-start'
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className='mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary'>
              <Sparkles size={14} />
              {t.waitlist.badge}
            </span>

            <Heading className='font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl'>
              {t.waitlist.title} <span className='gradient-text'>{t.waitlist.highlight}</span>
            </Heading>

            <p className='mt-5 max-w-xl text-lg text-muted-foreground'>
              {t.waitlist.description}
            </p>

            <ul className='mt-8 flex flex-col gap-3 text-start'>
              {t.waitlist.perks.map((perk) => (
                <li key={perk} className='flex items-center gap-3 text-sm md:text-base'>
                  <span className='flex h-6 w-6 shrink-0 items-center justify-center rounded-full gradient-bg text-primary-foreground'>
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className='glass glow-shadow relative w-full rounded-3xl p-6 sm:p-8'
          >
            <AnimatePresence mode='wait' initial={false}>
              {status === 'success' ? (
                <m.div
                  key='success'
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className='flex flex-col items-center py-8 text-center'
                  role='status'
                  aria-live='polite'
                >
                  <div className='mb-5 flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg text-primary-foreground'>
                    {alreadyJoined ? <MailCheck size={26} /> : <PartyPopper size={26} />}
                  </div>
                  <h3 className='font-display text-2xl font-bold'>
                    {alreadyJoined ? t.waitlist.alreadyIn : t.waitlist.welcome}
                    {submittedName ? `, ${submittedName}` : ''}!
                  </h3>
                  <p className='mt-3 max-w-sm text-muted-foreground'>
                    {alreadyJoined
                      ? t.waitlist.alreadyText
                      : (locale === 'en' && successMessage) || t.waitlist.successText}
                  </p>
                  <button
                    type='button'
                    onClick={() => setStatus('idle')}
                    className='mt-6 text-sm font-semibold text-primary hover:underline'
                  >
                    {t.waitlist.signUpAnother}
                  </button>
                </m.div>
              ) : (
                <m.form
                  key='form'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  className='flex flex-col gap-5'
                >
                  <div>
                    <h3 className='font-display text-xl font-bold md:text-2xl'>
                      {t.waitlist.formTitle}
                    </h3>
                    <p className='mt-1.5 text-sm text-muted-foreground'>
                      {t.waitlist.formDescription}
                    </p>
                  </div>

                  <div className='flex flex-col gap-2'>
                    <label htmlFor={`${formId}-first-name`} className='text-sm font-medium'>
                      {t.waitlist.firstName}
                    </label>
                    <input
                      id={`${formId}-first-name`}
                      name='firstName'
                      type='text'
                      autoComplete='given-name'
                      placeholder={t.waitlist.firstNamePlaceholder}
                      maxLength={FIRST_NAME_MAX_LENGTH}
                      required
                      disabled={isSubmitting}
                      className={inputClassName}
                    />
                  </div>

                  <div className='flex flex-col gap-2'>
                    <label htmlFor={`${formId}-email`} className='text-sm font-medium'>
                      {t.waitlist.email}
                    </label>
                    <div className='relative'>
                      <Mail
                        size={18}
                        className='pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted-foreground'
                      />
                      <input
                        id={`${formId}-email`}
                        name='email'
                        type='email'
                        autoComplete='email'
                        inputMode='email'
                        placeholder={t.waitlist.emailPlaceholder}
                        maxLength={EMAIL_MAX_LENGTH}
                        required
                        disabled={isSubmitting}
                        className={cn(inputClassName, 'ps-11')}
                      />
                    </div>
                  </div>

                  <div className='flex flex-col gap-2'>
                    <label htmlFor={`${formId}-persona`} className='text-sm font-medium'>
                      {t.waitlist.persona}
                    </label>
                    <div className='relative'>
                      <select
                        id={`${formId}-persona`}
                        name='persona'
                        defaultValue=''
                        required
                        disabled={isSubmitting}
                        className={cn(inputClassName, 'appearance-none pe-11')}
                      >
                        <option value='' disabled>
                          {t.waitlist.personaPlaceholder}
                        </option>
                        {waitlistPersonaValues.map((value) => (
                          <option key={value} value={value}>
                            {t.waitlist.personas[value]}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={18}
                        className='pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-muted-foreground'
                      />
                    </div>
                  </div>

                  {/* Honeypot: hidden from people, tempting for bots. */}
                  <div aria-hidden='true' className='absolute -left h-0 w-0 overflow-hidden'>
                    <label htmlFor={`${formId}-company`}>Company</label>
                    <input
                      id={`${formId}-company`}
                      name='company'
                      type='text'
                      tabIndex={-1}
                      autoComplete='off'
                    />
                  </div>

                  {status === 'error' && formError ? (
                    <p
                      role='alert'
                      className='rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive dark:text-red-300'
                    >
                      {getErrorMessage(formError)}
                    </p>
                  ) : null}

                  <m.button
                    type='submit'
                    disabled={isSubmitting}
                    whileHover={isSubmitting ? undefined : { scale: 1.02 }}
                    whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                    className='gradient-bg glow-shadow inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-80'
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className='animate-spin' /> {t.waitlist.submitting}
                      </>
                    ) : (
                      <>
                        {t.common.joinWaitlist} <ArrowRight size={18} className='rtl:rotate-180' />
                      </>
                    )}
                  </m.button>

                  <p className='text-xs leading-relaxed text-muted-foreground'>
                    {rich(t.waitlist.consent, {
                      terms: (text) => (
                        <Link href='/terms' className='font-medium text-primary hover:underline'>
                          {text}
                        </Link>
                      ),
                      privacy: (text) => (
                        <Link href='/privacy' className='font-medium text-primary hover:underline'>
                          {text}
                        </Link>
                      ),
                    })}
                  </p>
                </m.form>
              )}
            </AnimatePresence>
          </m.div>
        </div>
      </div>
    </section>
  );
}
