import { getProjects } from '@/src/lib/payload';
import FeaturedProjects from './FeaturedProjects';

/**
 * Server component wrapper that pre-fetches featured projects from Payload CMS
 * (or falls back to static data) in both languages and passes them to the client
 * FeaturedProjects component for instant locale toggling.
 */
export default async function FeaturedProjectsServer() {
  const [pt, en] = await Promise.all([
    getProjects({ locale: 'pt', featuredOnly: true }),
    getProjects({ locale: 'en', featuredOnly: true }),
  ]);

  return <FeaturedProjects initialProjects={{ pt, en }} />;
}
