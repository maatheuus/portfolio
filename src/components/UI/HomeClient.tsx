'use client';

import Heading from '@/src/components/Layout/Heading';
import Text from '@/src/components/Layout/Text';
import ContactLinks from '@/src/components/UI/ContactLinks';
import Skills from '@/src/components/UI/Skills';
import Tooltip from '@/src/helpers/Tooltip';
import { useLanguage } from '@/src/i18n/LanguageContext';
import useScrollPage from '@/src/util/scrollPage';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Client component: renders the hero section of the home page.
 * Handles smooth scroll (Lenis), language-aware copy, and client-only interactions.
 */
export default function HomeClient() {
  useScrollPage();
  const { t } = useLanguage();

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
              {t.home.heading}
            </Heading>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.16, ease: EASE }}
        >
          <Text className="max-w-2xl text-base md:text-lg">{t.home.subtext}</Text>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.22, ease: EASE }}
          className="inline-flex flex-wrap gap-x-1"
        >
          <Text>{t.home.besides}</Text>
          <Text className="flex items-center gap-1">
            {t.home.photographer.prefix}{' '}
            <Tooltip content={t.home.photographer.tooltip}>
              <span className="cursor-help font-semibold text-secondary-yellow underline">
                {t.home.photographer.label}
              </span>
            </Tooltip>
          </Text>
          <Text className="flex items-center gap-1">
            {t.home.musician.prefix}{' '}
            <Tooltip content={t.home.musician.tooltip}>
              <span className="cursor-help font-semibold text-secondary-yellow underline">
                {t.home.musician.label}
              </span>
            </Tooltip>
          </Text>
          <Text className="flex items-center gap-1">
            {t.home.cook.prefix}{' '}
            <Tooltip content={t.home.cook.tooltip}>
              <span className="cursor-help font-semibold text-secondary-yellow underline">
                {t.home.cook.label}
              </span>
            </Tooltip>{' '}
            {t.home.cook.suffix}
          </Text>
        </motion.div>
      </div>

      <Skills />
    </>
  );
}
