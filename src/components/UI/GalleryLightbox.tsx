'use client';

import { motion } from 'framer-motion';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import Text from '../Layout/Text';
import { useLanguage } from '@/src/i18n/LanguageContext';
import type { ImageProps } from './Gallery';

export type { ImageProps };

interface GalleryLightboxProps {
  title?: string;
  mobileTitle?: string;
  seeMore?: boolean;
  images: ImageProps[];
  categories?: string[];
}

export default function GalleryLightbox({
  images,
  title,
  mobileTitle,
  seeMore = true,
}: GalleryLightboxProps) {
  const { t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const slides = images.map((img) => ({
    src: typeof img.src === 'string' ? img.src : img.src.src,
    alt: img.caption || '',
  }));

  return (
    <div className="w-full">
      <div className="my-6 flex items-center gap-x-3">
        {mobileTitle ? (
          <>
            <Text className="hidden text-xl text-primary-white lg:inline">
              {title}
            </Text>
            <Text className="inline text-lg text-primary-white lg:hidden">
              {mobileTitle}
            </Text>
          </>
        ) : (
          <Text className="text-lg text-primary-white lg:text-xl">{title}</Text>
        )}
        {seeMore && (
          <Link
            href="/gallery"
            className="mt-1 hidden text-xs text-secondary-yellow no-underline md:inline-block"
          >
            {t.galleryLightbox.seeMore}
          </Link>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        {images.map((img, index) => {
          const key = typeof img.src === 'string' ? img.src : img.src.src;
          return (
            <motion.div
              key={key}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative aspect-square cursor-pointer overflow-hidden rounded-lg"
              onClick={() => {
                setSelectedImageIndex(index);
                setLightboxOpen(true);
              }}
            >
              <Image
                src={img.thumbnail}
                alt={img.caption || ''}
                fill
                className="h-full w-full object-cover"
              />
            </motion.div>
          );
        })}
      </motion.div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={selectedImageIndex}
      />
    </div>
  );
}
