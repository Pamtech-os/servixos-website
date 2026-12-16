import type { Metadata } from 'next';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ScrollToTop from '@/components/ScrollToTop';
import MotionProvider from '@/components/shared/MotionProvider';
import WaitlistSection from '@/components/WaitlistSection';
import { getI18n } from '@/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();

  return {
    title: t.waitlist.metaTitle,
    description: t.waitlist.metaDescription,
    alternates: {
      canonical: '/waitlist',
    },
    openGraph: {
      title: t.waitlist.ogTitle,
      description: t.waitlist.ogDescription,
      url: '/waitlist',
    },
  };
}

export default function WaitlistPage() {
  return (
    <main>
      <MotionProvider>
        <Navbar />
        <WaitlistSection variant='page' />
        <Footer />
        <ScrollToTop />
      </MotionProvider>
    </main>
  );
}
