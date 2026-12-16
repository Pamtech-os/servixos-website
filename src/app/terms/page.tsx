import type { Metadata } from 'next';
import Link from 'next/link';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ScrollToTop from '@/components/ScrollToTop';
import { ContactLink, LegalSection, legalLinkClassName } from '@/components/shared/LegalContent';
import LegalHeader from '@/components/shared/LegalHeader';
import MotionProvider from '@/components/shared/MotionProvider';
import { rich } from '@/i18n/format';
import { getI18n } from '@/i18n/server';

const LAST_UPDATED = new Date(Date.UTC(2026, 9, 31));

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();

  return {
    title: t.terms.metaTitle,
    description: t.terms.metaDescription,
    alternates: {
      canonical: '/terms',
    },
  };
}

const richValues = {
  email: <ContactLink />,
  privacy: (text: string) => (
    <Link href='/privacy' className={legalLinkClassName}>
      {text}
    </Link>
  ),
};

function Paragraphs({ items }: Readonly<{ items: string[] }>) {
  return items.map((text, index) => <p key={index}>{rich(text, richValues)}</p>);
}

export default async function TermsPage() {
  const { locale, t } = await getI18n();
  const terms = t.terms;

  return (
    <main>
      <MotionProvider>
        <Navbar />
        <article className='container mx-auto max-w-3xl px-4 pt-28 pb-20 text-muted-foreground md:pt-32'>
          <LegalHeader title={terms.title} lastUpdated={LAST_UPDATED} locale={locale} t={t} />
          <p className='mt-6'>{terms.intro}</p>

          <LegalSection title={terms.preLaunch.title}>
            <Paragraphs items={terms.preLaunch.paragraphs} />
          </LegalSection>

          <LegalSection title={terms.waitlist.title}>
            <Paragraphs items={terms.waitlist.paragraphs} />
          </LegalSection>

          <LegalSection title={terms.usingSite.title}>
            <p>{terms.usingSite.intro}</p>
            <ul className='flex list-disc flex-col gap-2 ps-5'>
              {terms.usingSite.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </LegalSection>

          <LegalSection title={terms.content.title}>
            <p>{terms.content.text}</p>
          </LegalSection>

          <LegalSection title={terms.advice.title}>
            <p>{terms.advice.text}</p>
          </LegalSection>

          <LegalSection title={terms.otherSites.title}>
            <p>{terms.otherSites.text}</p>
          </LegalSection>

          <LegalSection title={terms.liability.title}>
            <Paragraphs items={terms.liability.paragraphs} />
          </LegalSection>

          <LegalSection title={terms.law.title}>
            <p>{terms.law.text}</p>
          </LegalSection>

          <LegalSection title={terms.changes.title}>
            <p>{terms.changes.text}</p>
          </LegalSection>

          <LegalSection title={terms.contact.title}>
            <p>{rich(terms.contact.text, richValues)}</p>
          </LegalSection>
        </article>
        <Footer />
        <ScrollToTop />
      </MotionProvider>
    </main>
  );
}
