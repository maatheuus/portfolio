import { getGalleryImages } from '@/src/lib/payload';
import GalleryView from '@/src/components/UI/GalleryView';

/**
 * Server component: fetches all gallery images from Payload CMS
 * (or falls back to static imageData) and passes them to the client GalleryView.
 */
export default async function GalleryPage() {
  const images = await getGalleryImages();
  return <GalleryView images={images} />;
}
