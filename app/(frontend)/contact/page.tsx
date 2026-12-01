'use client';

import HeadingTopText from '@/src/components/Layout/HeadingTopText';
import Layout from '@/src/components/Layout/Layout';
import ContactGrid from '@/src/components/UI/contact/ContactGrid';
import { useLanguage } from '@/src/i18n/LanguageContext';

export default function Page() {
  const { settings } = useLanguage();

  return (
    <Layout>
      <div className="pt-24 text-center sm:pt-32">
        <HeadingTopText
          title={settings.contactPageTitle}
          description={settings.contactPageDescription}
        />
      </div>

      <ContactGrid isContactPage className="!pt-0" />
    </Layout>
  );
}
