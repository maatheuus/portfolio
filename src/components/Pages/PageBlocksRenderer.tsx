'use client';

import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import Link from 'next/link';
import Heading from '@/src/components/Layout/Heading';
import HeadingTopText from '@/src/components/Layout/HeadingTopText';
import Layout from '@/src/components/Layout/Layout';
import LexicalContent from '@/src/components/Layout/LexicalContent';
import Text from '@/src/components/Layout/Text';
import ContactLinks from '@/src/components/UI/ContactLinks';
import Gallery, { type ImageProps } from '@/src/components/UI/Gallery';
import ContactGrid from '@/src/components/UI/contact/ContactGrid';
import { useLanguage } from '@/src/i18n/LanguageContext';
import type { LocalizedPageData } from '@/src/lib/payload';

interface PageBlocksRendererProps {
  page: LocalizedPageData;
  galleriesByCategory: Record<string, ImageProps[]>;
}

export default function PageBlocksRenderer({
  page,
  galleriesByCategory,
}: PageBlocksRendererProps) {
  const { locale } = useLanguage();
  const doc = page[locale] ?? page.pt;
  const blocks = Array.isArray(doc.layout) ? doc.layout : [];

  return (
    <div className="space-y-16">
      {blocks.length === 0 && (
        <Layout>
          <HeadingTopText title={doc.title} description={doc.description || ''} />
        </Layout>
      )}

      {blocks.map((block, index) => {
        const key = `${block.blockType}-${block.id || index}`;

        if (block.blockType === 'hero') {
          return (
            <Layout key={key}>
              {block.showContactLinks && <ContactLinks className="mb-8" />}
              <Heading as="h1" className="mb-6 text-3xl md:text-5xl lg:text-6xl">
                {block.heading}
              </Heading>
              {block.subheading && (
                <Text className="max-w-2xl text-base text-primary-lightgrey md:text-lg">
                  {block.subheading}
                </Text>
              )}
            </Layout>
          );
        }

        if (block.blockType === 'richText') {
          return (
            <Layout key={key}>
              {block.heading && (
                <Heading as="h2" className="mb-6 text-2xl md:text-4xl">
                  {block.heading}
                </Heading>
              )}
              <LexicalContent
                data={block.content as SerializedEditorState | null | undefined}
              />
            </Layout>
          );
        }

        if (block.blockType === 'imageGallery') {
          const category = block.category || 'All';
          const images = galleriesByCategory[category] || [];
          return (
            <Layout key={key}>
              {block.heading && (
                <Heading as="h2" className="mb-8 text-2xl md:text-4xl">
                  {block.heading}
                </Heading>
              )}
              {images.length > 0 && <Gallery images={images} />}
            </Layout>
          );
        }

        if (block.blockType === 'cta') {
          const buttons = Array.isArray(block.buttons) ? block.buttons : [];
          return (
            <Layout key={key}>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center md:p-12">
                <Heading as="h2" className="mb-4 text-2xl md:text-4xl">
                  {block.heading}
                </Heading>
                {block.description && (
                  <Text className="mx-auto mb-8 max-w-2xl text-primary-lightgrey">
                    {block.description}
                  </Text>
                )}
                {buttons.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    {buttons.map((btn, btnIdx) => {
                      const isExternal = /^https?:\/\//.test(btn.url);
                      const isPrimary = btn.style !== 'secondary';
                      return (
                        <Link
                          key={`${btn.url}-${btnIdx}`}
                          href={btn.url}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className={
                            isPrimary
                              ? 'rounded-full bg-secondary-yellow px-6 py-3 text-sm font-semibold text-primary-black transition-opacity hover:opacity-90'
                              : 'rounded-full border border-primary-grey px-6 py-3 text-sm font-medium text-primary-white transition-colors hover:border-secondary-yellow hover:text-secondary-yellow'
                          }
                        >
                          {btn.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </Layout>
          );
        }

        if (block.blockType === 'contactGrid') {
          return (
            <section key={key} className="py-12 text-center">
              <ContactGrid isContactPage={block.showHeading === false} />
            </section>
          );
        }

        return null;
      })}
    </div>
  );
}
