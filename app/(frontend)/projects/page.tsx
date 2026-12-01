import { getProjects } from '@/src/lib/payload';
import ProjectsView from '@/src/components/UI/projectsPage/ProjectsView';

/**
 * Server component: fetches projects from Payload CMS in both
 * Portuguese and English and passes them to the client-side ProjectsView
 * for reactive language switching.
 */
export default async function Page() {
  const [pt, en] = await Promise.all([
    getProjects({ locale: 'pt' }),
    getProjects({ locale: 'en' }),
  ]);

  return <ProjectsView projects={{ pt, en }} />;
}
