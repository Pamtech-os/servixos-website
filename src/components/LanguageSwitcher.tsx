'use client';

import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Check, Globe, Loader2 } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';

import { localeInfo, locales } from '@/i18n/config';
import { useI18n } from '@/i18n/LanguageProvider';
import { cn } from '@/lib/utils';

export default function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t, setLocale, isChanging } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        ref={buttonRef}
        type='button'
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={`${t.common.language}: ${localeInfo[locale].nativeName}`}
        aria-haspopup='true'
        aria-expanded={isOpen}
        aria-controls={menuId}
        className='flex items-center gap-1.5 rounded-full p-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
      >
        {isChanging ? <Loader2 size={18} className='animate-spin' /> : <Globe size={18} />}
        <span className='uppercase'>{locale}</span>
      </button>

      <AnimatePresence>
        {isOpen ? (
          <m.ul
            id={menuId}
            aria-label={t.common.language}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className='absolute end-0 top-full z-60 mt-2 max-h-[70vh] w-48 overflow-y-auto rounded-2xl border bg-card p-1.5 text-card-foreground shadow-lg'
          >
            {locales.map((code) => {
              const isActive = code === locale;
              return (
                <li key={code}>
                  <button
                    type='button'
                    lang={localeInfo[code].htmlLang}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => {
                      setIsOpen(false);
                      setLocale(code);
                    }}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start text-sm transition-colors hover:bg-muted',
                      isActive ? 'font-semibold text-primary' : 'text-foreground'
                    )}
                  >
                    {localeInfo[code].nativeName}
                    {isActive ? <Check size={16} className='shrink-0' /> : null}
                  </button>
                </li>
              );
            })}
          </m.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
