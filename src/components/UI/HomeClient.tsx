'use client';

import Heading from '@/src/components/Layout/Heading';
import Text from '@/src/components/Layout/Text';
import ContactLinks from '@/src/components/UI/ContactLinks';
import Skills from '@/src/components/UI/Skills';
import Tooltip from '@/src/helpers/Tooltip';
import { useLanguage } from '@/src/i18n/LanguageContext';
import useScrollPage from '@/src/util/scrollPage';
import { motion } from 'framer-motion';
import Link from 'next/link';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Client component: renders the hero section of the home page.
 * Handles smooth scroll (Lenis), language-aware copy, and client-only interactions.
 */
export default function HomeClient() {
  useScrollPage();
  const { home } = useLanguage();

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <ContactLinks />
      </motion.div>

      <div>
        <div className="mb-8 overflow-hidden pb-1">
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: '0%' }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          >
            <Heading as="h1" className="text-3xl md:text-5xl lg:text-7xl">
              {home.heroHeading}
            </Heading>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.16, ease: EASE }}
        >
          <Text className="max-w-2xl text-base md:text-lg">{home.heroSubtext}</Text>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.22, ease: EASE }}
          className="inline-flex flex-wrap gap-x-1"
        >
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
        </motion.div>
      </div>

      <Skills />
    </>
  );
}
