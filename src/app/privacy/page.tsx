import type { Metadata } from 'next';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ScrollToTop from '@/components/ScrollToTop';
import { ContactLink, LegalSection, legalLinkClassName } from '@/components/shared/LegalContent';
import LegalHeader from '@/components/shared/LegalHeader';
import MotionProvider from '@/components/shared/MotionProvider';
import { bold, rich } from '@/i18n/format';
import { getI18n } from '@/i18n/server';

const LAST_UPDATED = new Date(Date.UTC(2026, 9, 31));

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();

  return {
    title: t.privacy.metaTitle,
    description: t.privacy.metaDescription,
    alternates: {
      canonical: '/privacy',
    },
  };
}

// Names are technical identifiers, so they stay the same in every language.
const cookies = [
  { key: 'meta', name: '_fbp, _fbc' },
  { key: 'consent', name: 'cookie-consent' },
  { key: 'theme', name: 'theme' },
  { key: 'locale', name: 'locale' },
] as const;

const metaPolicyLink = (text: string) => (
  <a
    href='https://www.facebook.com/privacy/policy/'
    target='_blank'
    rel='noopener noreferrer'
    className={legalLinkClassName}
  >
    {text}
  </a>
);

export default async function PrivacyPage() {
  const { locale, t } = await getI18n();
  const p = t.privacy;
  const richValues = { b: bold, email: <ContactLink />, metaPolicy: metaPolicyLink };

  return (
    <main>
      <MotionProvider>
        <Navbar />
        <article className='container mx-auto max-w-3xl px-4 pt-28 pb-20 text-muted-foreground md:pt-32'>
          <LegalHeader title={p.title} lastUpdated={LAST_UPDATED} locale={locale} t={t} />
          <p className='mt-6'>{rich(p.intro, richValues)}</p>

          <LegalSection title={p.collect.title}>
            <ul className='flex list-disc flex-col gap-2 ps-5'>
              {p.collect.items.map((item, index) => (
                <li key={index}>{rich(item, richValues)}</li>
              ))}
            </ul>
          </LegalSection>

          <LegalSection title={p.use.title}>
            <ul className='flex list-disc flex-col gap-2 ps-5'>
              {p.use.items.map((item, index) => (
                <li key={index}>{rich(item, richValues)}</li>
              ))}
            </ul>
          </LegalSection>

          <LegalSection title={p.share.title}>
            <ul className='flex list-disc flex-col gap-2 ps-5'>
              {p.share.items.map((item, index) => (
                <li key={index}>{rich(item, richValues)}</li>
              ))}
            </ul>
            <p>{p.share.transfers}</p>
          </LegalSection>

          <LegalSection title={p.retention.title}>
            <p>{p.retention.text}</p>
          </LegalSection>

          <LegalSection id='cookies' title={p.cookies.title}>
            <p>{rich(p.cookies.text, richValues)}</p>
            <div className='overflow-x-auto rounded-xl border'>
              <table className='w-full min-w-xl text-start text-sm'>
                <thead className='bg-muted/50 text-foreground'>
                  <tr>
                    <th scope='col' className='p-3 text-start font-semibold'>{p.cookies.columns.name}</th>
                    <th scope='col' className='p-3 text-start font-semibold'>{p.cookies.columns.type}</th>
                    <th scope='col' className='p-3 text-start font-semibold'>{p.cookies.columns.purpose}</th>
                    <th scope='col' className='p-3 text-start font-semibold'>{p.cookies.columns.duration}</th>
                    <th scope='col' className='p-3 text-start font-semibold'>{p.cookies.columns.used}</th>
                  </tr>
                </thead>
                <tbody>
                  {cookies.map((cookie) => {
                    const row = p.cookies.rows[cookie.key];
                    return (
                      <tr key={cookie.key} className='border-t align-top'>
                        <td className='p-3 font-medium text-foreground' dir='ltr'>
                          {cookie.name}
                        </td>
                        <td className='p-3'>{row.type}</td>
                        <td className='p-3'>{row.purpose}</td>
                        <td className='p-3'>{row.duration}</td>
                        <td className='p-3'>{row.used}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </LegalSection>

          <LegalSection title={p.rights.title}>
            <p>{rich(p.rights.text, richValues)}</p>
          </LegalSection>

          <LegalSection title={p.changes.title}>
            <p>{p.changes.text}</p>
          </LegalSection>

          <LegalSection title={p.contact.title}>
            <p>{rich(p.contact.text, richValues)}</p>
          </LegalSection>
        </article>
        <Footer />
        <ScrollToTop />
      </MotionProvider>
    </main>
  );
}
