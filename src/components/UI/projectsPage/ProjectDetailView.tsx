'use client';

import FeaturedProjectsCarousel from '@/src/components/UI/ProjectsCarousel';
import {
  ProjectBadge,
  type ProjectStatus,
} from '@/src/components/UI/featuredProjects/ProjectBadge';
import { useLanguage } from '@/src/i18n/LanguageContext';
import type { LocalizedProject } from '@/src/lib/payload';
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  GithubLogoIcon,
} from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';

interface ProjectDetailViewProps {
  project: {
    pt: LocalizedProject;
    en: LocalizedProject;
  };
}

export default function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const { t, locale } = useLanguage();
  const currentProject = project[locale] ?? project.pt;

  const projectText = [
    {
      title: t.projectDetail.challenge,
      desc: currentProject.challenge,
    },
    {
      title: t.projectDetail.solution,
      desc: currentProject.solution,
    },
  ];

  return (
    <main className="min-h-screen bg-primary-black text-primary-white">
      <section className="py-24 sm:py-32">
        <div className="container mx-auto max-w-4xl px-4">
          <Link
            href="/projects"
            className="mb-8 flex w-max items-center gap-2 font-medium text-primary-grey transition-colors hover:text-secondary-yellow"
          >
            <ArrowLeftIcon size={20} /> {t.projectDetail.back}
          </Link>

          <div className="mb-8 flex items-center gap-4 text-sm font-medium text-primary-white/80">
            <span>{currentProject.role}</span>
            <span>•</span>
            <span>{currentProject.year}</span>
            <span>•</span>
            <span>{currentProject.category}</span>
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <h1 className="text-4xl font-bold md:text-5xl">{currentProject.title}</h1>
            {currentProject.status && (
              <ProjectBadge status={currentProject.status as ProjectStatus} />
            )}
          </div>

          <p className="mb-12 text-xl text-primary-white/80">
            {currentProject.tagline}
          </p>

          <div className="mb-16 aspect-video w-full overflow-hidden rounded-xl">
            <FeaturedProjectsCarousel images={currentProject.images} />
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="space-y-12 lg:col-span-2">
              <div className="space-y-8">
                {projectText.map((item, index) => item.desc && (
                  <div key={index}>
                    <h2 className="mb-4 text-2xl font-bold text-primary-white">
                      {item.title}
                    </h2>
                    <div className="space-y-4">
                      {item.desc.split('\n\n').map((paragraph, i) => (
                        <p key={i} className="text-lg leading-relaxed text-primary-grey">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {currentProject.features?.length > 0 && (
                <div>
                  <h2 className="mb-6 text-2xl font-bold text-primary-white">
                    {t.projectDetail.keyFeatures}
                  </h2>
                  <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {currentProject.features.map((feature: string) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-primary-grey"
                      >
                        <CheckCircleIcon
                          size={20}
                          className="mt-1 flex-shrink-0 text-secondary-yellow"
                        />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-12 lg:pl-8">
              <div>
                <h2 className="mb-6 text-xl font-bold text-primary-white">
                  {t.projectDetail.technologies}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {currentProject.tags.map((tag: string) => (
                    <span key={tag} className="tags">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {(currentProject.github || currentProject.live) && (
                <div>
                  <h2 className="mb-6 text-xl font-bold text-primary-white">
                    {t.projectDetail.links}
                  </h2>
                  <div className="flex flex-col gap-4">
                    {currentProject.github && (
                      <a
                        href={currentProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-medium text-primary-grey transition-colors hover:text-secondary-yellow"
                      >
                        <GithubLogoIcon size={20} /> {t.projectDetail.viewSource}
                      </a>
                    )}
                    {currentProject.live && (
                      <a
                        href={currentProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-medium text-primary-grey transition-colors hover:text-secondary-yellow"
                      >
                        <ArrowUpRightIcon size={20} /> {t.projectDetail.visitLive}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
