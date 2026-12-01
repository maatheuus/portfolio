import FeaturedProjectsServer from '@/src/components/UI/featuredProjects/FeaturedProjectsServer';
import ContactGrid from '@/src/components/UI/contact/ContactGrid';
import HomeClient from '@/src/components/UI/HomeClient';

/**
 * Server component: fetches data and orchestrates the home page layout.
 * Client-only concerns (smooth scroll, language context) live in HomeClient.
 */
export default async function Page() {
  return (
    <>
      {/* Client shell: handles smooth scroll + hero/skills/contact content */}
      <HomeClient />
      {/* Server-fetched featured projects injected between Skills and ContactGrid */}
      <FeaturedProjectsServer />
      <section className="py-24 text-center">
        <ContactGrid />
      </section>
    </>
  );
}
