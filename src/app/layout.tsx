import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { DM_Sans, Space_Grotesk } from 'next/font/google';
import Script from 'next/script';
import type { ReactNode } from 'react';

import CookieConsent from '@/components/CookieConsent';
import { localeInfo } from '@/i18n/config';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { getI18n, toClientDictionary } from '@/i18n/server';

import '@/index.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://servixos.com';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const themeInitializerScript =
  "(()=>{try{const t=localStorage.getItem('theme');const d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch{}})();";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t.meta.title,
      template: '%s | Servix OS',
    },
    description: t.meta.description,
    keywords: [
      'AI entrepreneurship platform',
      'start a business',
      'business idea generator',
      'AI business platform',
      'AI website builder',
      'online office',
      'small business tools',
      'entrepreneur software',
      'Servix OS',
      'servixos',
      'Servix os',
      'servix os',
    ],
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.ogDescription,
      url: '/',
      siteName: 'Servix OS',
      locale: localeInfo[locale].ogLocale,
      type: 'website',
      images: [
        {
          url: '/favicon.png',
          width: 512,
          height: 512,
          alt: 'Servix OS',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.twitterDescription,
      images: ['/favicon.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '16x16 32x32' },
        { url: '/favicon.png', type: 'image/png', sizes: '512x512' },
      ],
      shortcut: '/favicon.ico',
      apple: '/favicon.png',
    },
    category: 'business',
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f7fb' },
    { media: '(prefers-color-scheme: dark)', color: '#0c111b' },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const { locale, t } = await getI18n();
  const { htmlLang, dir } = localeInfo[locale];
  // Set by src/proxy.ts so this inline script passes the Content-Security-Policy.
  const nonce = (await headers()).get('x-nonce') ?? undefined;

  return (
    <html
      lang={htmlLang}
      dir={dir}
      className={`${spaceGrotesk.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Script
          id='theme-init'
          strategy='beforeInteractive'
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: themeInitializerScript }}
        />
        <LanguageProvider locale={locale} dictionary={toClientDictionary(t)}>
          {children}
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
