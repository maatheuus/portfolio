'use client';

import Heading from '@/src/components/Layout/Heading';
import Layout from '@/src/components/Layout/Layout';
import Text from '@/src/components/Layout/Text';
import ContactLinks from '@/src/components/UI/ContactLinks';
import Skills from '@/src/components/UI/Skills';
import Tooltip from '@/src/helpers/Tooltip';
import { useLanguage } from '@/src/i18n/LanguageContext';
import useScrollPage from '@/src/util/scrollPage';
import Link from 'next/link';

/**
 * Client component: renders the hero section of the home page.
 * Handles smooth scroll (Lenis), language-aware copy, and client-only interactions.
 */
export default function HomeClient() {
  useScrollPage();
  const { home } = useLanguage();

  return (
    <Layout>
      <ContactLinks />
      <div>
        <Heading as="h1" className="mb-8 text-3xl md:text-5xl lg:text-7xl">
          {home.heroHeading}
        </Heading>{' '}
        <Text className="max-w-2xl text-base md:text-lg">{home.heroSubtext}</Text>
        <div className="inline-flex flex-wrap gap-x-1">
          {home.besidesIntro && <Text>{home.besidesIntro}</Text>}
          {home.highlights.map((item, idx) => {
            const isExternal = Boolean(item.url && /^https?:\/\//.test(item.url));
            const labelNode = item.url ? (
              <Link
                href={item.url}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="font-semibold text-secondary-yellow underline transition-opacity hover:opacity-80"
              >
                {item.label}
              </Link>
            ) : (
              <span className="cursor-help font-semibold text-secondary-yellow underline">
                {item.label}
              </span>
            );

            return (
              <Text key={`${item.label}-${idx}`} className="flex items-center gap-1">
                {item.prefix ? `${item.prefix} ` : null}
                {item.tooltip ? <Tooltip content={item.tooltip}>{labelNode}</Tooltip> : labelNode}
                {item.suffix ? ` ${item.suffix}` : null}
              </Text>
            );
          })}
        </div>
      </div>
      <Skills />
    </Layout>
  );
}
