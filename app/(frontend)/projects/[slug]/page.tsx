import ProjectDetailView from '@/src/components/UI/projectsPage/ProjectDetailView';
import { getProjectBySlug } from '@/src/lib/payload';
import { notFound } from 'next/navigation';

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [projectPt, projectEn] = await Promise.all([
    getProjectBySlug(slug, { locale: 'pt' }),
    getProjectBySlug(slug, { locale: 'en' }),
  ]);

  if (!projectPt && !projectEn) {
    notFound();
  }

  return (
    <ProjectDetailView
      project={{
        pt: projectPt ?? projectEn!,
        en: projectEn ?? projectPt!,
      }}
    />
  );
}
