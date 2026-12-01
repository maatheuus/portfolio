'use client';

import { useRef } from 'react';
import HeadingTopText from '../../Layout/HeadingTopText';
import { useLanguage } from '@/src/i18n/LanguageContext';
import ContactGrid from '../contact/ContactGrid';
import TimelineContent, { type LocalizedExperiencesMap } from './TimelineContent';

interface TimelineProps {
  initialItems?: LocalizedExperiencesMap;
}

const Timeline = ({ initialItems }: TimelineProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  return (
    <section className="pb-12 pt-0" ref={containerRef}>
      <div className="container mx-auto px-4">
        <HeadingTopText title={t.works.heading} description={t.works.description} />
        <TimelineContent initialItems={initialItems} />
      </div>
      <section className="pt-24 text-center">
        <ContactGrid />
      </section>
    </section>
  );
};

export default Timeline;
