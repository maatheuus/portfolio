'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { timelineTranslationsPt } from '@/src/i18n/timelineTranslations';
import TimelineCard from './TimelineCard';
import { timelineData } from './utils';
import type { LocalizedExperience } from '@/src/lib/payload';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface LocalizedExperiencesMap {
  pt: LocalizedExperience[];
  en: LocalizedExperience[];
}

interface TimelineContentProps {
  /**
   * Pre-fetched experiences from the server (Payload CMS or static fallback)
   * in both pt and en languages for instant client-side toggling.
   */
  initialItems?: LocalizedExperiencesMap;
}

export default function TimelineContent({ initialItems }: TimelineContentProps) {
  const timelineContentRef = useRef<HTMLDivElement>(null);
  const { locale } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: timelineContentRef,
    offset: ['start 75%', 'end 75%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const items: LocalizedExperience[] = initialItems
    ? (initialItems[locale] ?? initialItems.pt)
    : locale === 'en'
      ? (timelineData as LocalizedExperience[])
      : timelineData.map((item, index) => ({
          ...item,
          type: item.type as 'work' | 'education',
          company: (item as { company?: string }).company,
          institution: (item as { institution?: string }).institution,
          title: timelineTranslationsPt[index].title ?? item.title,
          description: timelineTranslationsPt[index].description,
        }));

  return (
    <div className="relative mt-12 md:mt-16">
      {/* Dashed SVG blueprint spine track */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-0 h-full w-2 -translate-x-1/2 md:left-1/2"
        preserveAspectRatio="none"
      >
        <line
          x1="4"
          y1="0"
          x2="4"
          y2="100%"
          stroke="#FFBA08"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
      </svg>

      {/* Active glowing golden progress line */}
      <motion.div
        className="pointer-events-none absolute left-4 top-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-secondary-yellow/60 via-secondary-yellow to-secondary-yellow shadow-[0_0_12px_rgba(255,186,8,0.55)] md:left-1/2"
        style={{ height: lineHeight }}
      />

      {/* Traveling luminous beacon riding the scroll progress tip */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 z-10 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
        style={{ top: lineHeight }}
      >
        <span className="block h-2.5 w-2.5 rounded-full bg-secondary-yellow shadow-[0_0_14px_4px_rgba(255,186,8,0.7)]" />
      </motion.div>

      <div ref={timelineContentRef} className="space-y-8 md:space-y-14">
        {items.map((item, index) => {
          const isLeft = index % 2 === 0;
          const isWork = item.type === 'work';

          return (
            <motion.div
              key={`${item.type}-${index}`}
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.48, ease: EASE }}
              className={`relative md:flex md:items-center ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Mobile SVG connector branch from left spine to card */}
              <svg
                aria-hidden="true"
                viewBox="0 0 36 16"
                className="pointer-events-none absolute left-4 top-6 h-4 w-9 md:hidden"
                fill="none"
              >
                <motion.path
                  d="M 0 8 L 32 8"
                  stroke="#FFBA08"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={32}
                  initial={{ strokeDashoffset: 32 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
                />
                <motion.circle
                  cx="32"
                  cy="8"
                  r="2.5"
                  fill="#FFBA08"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.25, delay: 0.42, ease: EASE }}
                />
              </svg>

              {/* Desktop SVG connector branch from center spine to left/right card */}
              <svg
                aria-hidden="true"
                viewBox="0 0 56 16"
                className={`pointer-events-none absolute top-1/2 hidden h-4 w-14 -translate-y-1/2 md:block ${
                  isLeft ? 'right-1/2' : 'left-1/2'
                }`}
                fill="none"
              >
                <motion.path
                  d={isLeft ? 'M 56 8 L 6 8' : 'M 0 8 L 50 8'}
                  stroke="#FFBA08"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={50}
                  initial={{ strokeDashoffset: 50 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
                />
                <motion.circle
                  cx={isLeft ? 6 : 50}
                  cy="8"
                  r="2.5"
                  fill="#FFBA08"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.25, delay: 0.42, ease: EASE }}
                />
              </svg>

              {/* Card column */}
              <div
                className={`w-full pl-12 md:w-1/2 ${
                  isLeft ? 'md:pl-0 md:pr-14' : 'md:pl-14'
                }`}
              >
                <div className="group">
                  <TimelineCard item={item} />
                </div>
              </div>

              {/* Animated SVG Milestone Node */}
              <div className="absolute left-4 top-4 z-20 h-8 w-8 -translate-x-1/2 md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                {/* Expanding sonar ring on reveal */}
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border border-secondary-yellow/60"
                  initial={{ scale: 0.6, opacity: 0.8 }}
                  whileInView={{ scale: 1.9, opacity: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
                />

                <svg viewBox="0 0 32 32" className="h-full w-full" fill="none">
                  {/* Solid dark backdrop to mask spine */}
                  <circle cx="16" cy="16" r="13" fill="#110B11" />
                  {/* Animated drawing outer ring */}
                  <motion.circle
                    cx="16"
                    cy="16"
                    r="12"
                    stroke="#FFBA08"
                    strokeWidth="1.75"
                    strokeDasharray={76}
                    initial={{ strokeDashoffset: 76, rotate: -90 }}
                    whileInView={{ strokeDashoffset: 0, rotate: -90 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.55, ease: EASE }}
                    style={{ originX: '16px', originY: '16px' }}
                  />
                  {/* Center glyph: filled diamond for work, crisp inner dot for education */}
                  {isWork ? (
                    <motion.path
                      d="M 16 10.5 L 21.5 16 L 16 21.5 L 10.5 16 Z"
                      fill="#FFBA08"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.3, delay: 0.2, ease: EASE }}
                      style={{ originX: '16px', originY: '16px' }}
                    />
                  ) : (
                    <motion.circle
                      cx="16"
                      cy="16"
                      r="4"
                      fill="#FFBA08"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.3, delay: 0.2, ease: EASE }}
                      style={{ originX: '16px', originY: '16px' }}
                    />
                  )}
                </svg>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
