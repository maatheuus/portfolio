'use client';

import Gallery, { type ImageProps } from '@/src/components/UI/Gallery';
import { useLanguage } from '@/src/i18n/LanguageContext';

interface GalleryViewProps {
  /** Pre-fetched gallery images from the server (Payload CMS or static fallback). */
  images: ImageProps[];
}

/**
 * Client component: handles category state and renders the Gallery UI.
 * Receives pre-fetched images from the server page component.
 */
export default function GalleryView({ images }: GalleryViewProps) {
  const { t } = useLanguage();

  const categories = [
    { value: 'All', label: t.gallery.categoryAll },
    { value: 'Basketball', label: t.gallery.categories.Basketball },
    { value: 'Porto Alegre', label: t.gallery.categories['Porto Alegre'] },
    { value: 'Nature', label: t.gallery.categories.Nature },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">{t.gallery.title}</h1>
      <Gallery images={images} categories={categories} />
    </div>
  );
}
