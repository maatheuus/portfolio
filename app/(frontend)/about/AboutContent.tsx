'use client';

import HeadingTopText from '@/src/components/Layout/HeadingTopText';
import LexicalContent from '@/src/components/Layout/LexicalContent';
import Text from '@/src/components/Layout/Text';
import ContactGrid from '@/src/components/UI/contact/ContactGrid';
import GalleryLightbox from '@/src/components/UI/GalleryLightbox';
import Tooltip from '@/src/helpers/Tooltip';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { basketImg, photos, poaImg } from '@/src/util/imageData';

const galleryImagesByCategory = {
  Basketball: basketImg,
  'Porto Alegre': poaImg,
  Nature: photos,
};

export default function AboutContent() {
  const { about } = useLanguage();

  return (
    <>
      <div className="space-y-12">
        <HeadingTopText title={about.title} description={about.description} />

        <div className="[&>p]:hyphens-manual">
          <LexicalContent data={about.bio} className="mt-4" />

          {about.milestone.label && (
            <Text className="mt-4 hyphens-auto text-lg">
              {about.milestone.tooltip ? (
                <Tooltip content={about.milestone.tooltip}>
                  <span className="cursor-help font-semibold text-secondary-yellow underline">
                    {about.milestone.label}
                  </span>
                </Tooltip>
              ) : (
                <span className="font-semibold text-secondary-yellow">
                  {about.milestone.label}
                </span>
              )}
              {about.milestone.suffix}
            </Text>
          )}

          {about.galleries.length > 0 && (
            <div>
              {about.breaksIntro && (
                <Text className="mt-4 hyphens-auto text-lg">{about.breaksIntro}</Text>
              )}
              <div className="h-full">
                {about.galleries.map((gallery, idx) => (
                  <GalleryLightbox
                    key={`${gallery.category}-${idx}`}
                    title={gallery.title}
                    mobileTitle={gallery.mobileTitle}
                    images={galleryImagesByCategory[gallery.category] || photos}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <section className="py-24 text-center">
        <ContactGrid />
      </section>
    </>
  );
}
