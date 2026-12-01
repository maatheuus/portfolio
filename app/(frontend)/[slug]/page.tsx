import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageBlocksRenderer from '@/src/components/Pages/PageBlocksRenderer';
import type { ImageProps } from '@/src/components/UI/Gallery';
import { getGalleryImages, getPageBySlug } from '@/src/lib/payload';

interface DynamicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: DynamicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  if (!page) return {};

  return {
    title: page.pt.title || page.en.title,
    description: page.pt.description || page.en.description || undefined,
  };
}

export default async function DynamicPage({ params }: DynamicPageProps) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  // Pre-fetch any gallery categories referenced by imageGallery blocks
  const categories = new Set<string>();
  const layout = Array.isArray(page.pt.layout) ? page.pt.layout : [];
  for (const block of layout) {
    if (block.blockType === 'imageGallery') {
      categories.add(block.category || 'All');
    }
  }

  const galleriesByCategory: Record<string, ImageProps[]> = {};
  await Promise.all(
    Array.from(categories).map(async (category) => {
      galleriesByCategory[category] = await getGalleryImages(category);
    }),
  );

  return <PageBlocksRenderer page={page} galleriesByCategory={galleriesByCategory} />;
}
