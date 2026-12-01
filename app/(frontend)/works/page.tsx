import Timeline from '@/src/components/UI/timeline/Timeline';
import { getExperiences } from '@/src/lib/payload';

/**
 * Server component: fetches timeline experiences from Payload CMS in both
 * Portuguese and English for instant client-side locale toggling.
 */
export default async function Page() {
  const [pt, en] = await Promise.all([
    getExperiences({ locale: 'pt' }),
    getExperiences({ locale: 'en' }),
  ]);

  return <Timeline initialItems={{ pt, en }} />;
}
