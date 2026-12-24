'use client';

import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';

import { useI18n } from '@/i18n/LanguageProvider';
import {
  getThemePreference,
  setThemePreference,
  subscribeToThemePreference,
  themePreferences,
  type ThemePreference,
} from '@/lib/theme';
import { cn } from '@/lib/utils';

const icons: Record<ThemePreference, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export default function ThemeSwitcher({ className }: { className?: string }) {
  const { t } = useI18n();
  // undefined until hydrated, because the server can't know the visitor's choice.
  const preference = useSyncExternalStore(
    subscribeToThemePreference,
    getThemePreference,
    () => undefined
  );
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

  const ActiveIcon = preference ? icons[preference] : null;

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      <button
        ref={buttonRef}
        type='button'
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={preference ? `${t.common.theme.label}: ${t.common.theme[preference]}` : t.common.theme.label}
        aria-haspopup='true'
        aria-expanded={isOpen}
        aria-controls={menuId}
        className='rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
      >
        {ActiveIcon ? (
          <ActiveIcon size={18} />
        ) : (
          // Before hydration, CSS picks the icon from the theme the init script applied.
          <>
            <Sun size={18} className='block dark:hidden' />
            <Moon size={18} className='hidden dark:block' />
          </>
        )}
      </button>

      <AnimatePresence>
        {isOpen ? (
          <m.ul
            id={menuId}
            aria-label={t.common.theme.label}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className='absolute end-0 top-full z-60 mt-2 w-40 rounded-2xl border bg-card p-1.5 text-card-foreground shadow-lg'
          >
            {themePreferences.map((option) => {
              const Icon = icons[option];
              const isActive = option === preference;
              return (
                <li key={option}>
                  <button
                    type='button'
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => {
                      setIsOpen(false);
                      setThemePreference(option);
                    }}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm transition-colors hover:bg-muted',
                      isActive ? 'font-semibold text-primary' : 'text-foreground'
                    )}
                  >
                    <Icon size={16} className='shrink-0' />
                    <span className='flex-1'>{t.common.theme[option]}</span>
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
