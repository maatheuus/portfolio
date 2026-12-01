import Layout from '@/src/components/Layout/Layout';
import ContactGrid from '@/src/components/UI/contact/ContactGrid';
import FeaturedProjectsServer from '@/src/components/UI/featuredProjects/FeaturedProjectsServer';
import HomeClient from '@/src/components/UI/HomeClient';

/**
 * Server component: fetches data and orchestrates the home page layout.
 * All top-level sections live inside a single <Layout> so vertical spacing
 * (`space-y-12 md:space-y-16 lg:space-y-20`) applies consistently between them.
 */
export default async function Page() {
  return (
    <Layout>
      <HomeClient />
      <FeaturedProjectsServer />
      <ContactGrid />
    </Layout>
  );
}
