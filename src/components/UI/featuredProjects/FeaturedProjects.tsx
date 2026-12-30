'use client';

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GithubLogoIcon,
} from '@phosphor-icons/react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import HeadingTopText from '../../Layout/HeadingTopText';
import Layout from '../../Layout/Layout';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { useLocalizedProjects } from '@/src/i18n/useLocalizedProjects';
import ProjectsCarousel from '../ProjectsCarousel';
import { ProjectBadge, type ProjectStatus } from './ProjectBadge';
import type { LocalizedProject } from '@/src/lib/payload';

export interface LocalizedProjectsMap {
  pt: LocalizedProject[];
  en: LocalizedProject[];
}

interface FeaturedProjectsProps {
  /**
   * Pre-fetched featured projects from the server (Payload CMS or static fallback).
   * When provided, the local `useLocalizedProjects` hook is bypassed.
   */
  initialProjects?: LocalizedProjectsMap;
}

const FeaturedProjects = ({ initialProjects }: FeaturedProjectsProps) => {
  const { t, locale, home } = useLanguage();
  // Use server-provided bilingual data when available; fall back to the client-side hook otherwise.
  const hookProjects = useLocalizedProjects();
  const featuredProjects = initialProjects
    ? (initialProjects[locale] ?? initialProjects.pt)
    : hookProjects.filter((p) => p.featured);

  return (
    <Layout>
      <div className="container mx-auto px-4">
        <HeadingTopText
          title={home.featuredProjectsHeading}
          description={home.featuredProjectsDescription}
        />

        <div className="space-y-20">
          {featuredProjects.map((project) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="relative mb-8 overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary-yellow/0 via-secondary-yellow/0 to-secondary-yellow/40 opacity-100" />
                <ProjectsCarousel images={project.images} />
              </div>

              <div className="group/project relative select-none rounded-lg md:select-auto">
                <div className="mb-2 flex flex-wrap items-center gap-4">
                  <h3 className="text-3xl font-bold text-primary-white">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors duration-200 after:absolute after:inset-0 hover:text-secondary-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-yellow group-hover/project:text-secondary-yellow"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <ProjectBadge status={project.status as ProjectStatus} />
                </div>

                <p className="mb-6 text-lg text-primary-lightgrey">
                  {project.tagline}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tags">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="max-w-none space-y-4">
                  <div>
                    <h4 className="mb-1 text-lg font-semibold text-secondary-yellow">
                      {t.featuredProjects.challenge}
                    </h4>
                    <p className="text-base leading-relaxed text-primary-white/90">
                      {project.shortChallenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-lg font-semibold text-secondary-yellow">
                      {t.featuredProjects.solution}
                    </h4>
                    <p className="text-base leading-relaxed text-primary-white/90">
                      {project.shortSolution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-zinc-800/80 pt-5">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group/cta inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-primary-white transition-colors duration-200 hover:text-secondary-yellow"
                >
                  <span>{t.projectCard.seeMore}</span>
                  <ArrowRightIcon className="h-4 w-4 text-secondary-yellow transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                </Link>
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-primary-lightgrey transition-colors duration-200 hover:text-secondary-yellow"
                  >
                    <GithubLogoIcon className="h-4 w-4" />
                    {t.featuredProjects.code}
                  </Link>
                )}
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-primary-lightgrey transition-colors duration-200 hover:text-secondary-yellow"
                  >
                    <ArrowUpRightIcon className="h-4 w-4" />
                    {t.featuredProjects.liveDemo}
                  </Link>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link href="/projects">
            <div className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-yellow-500 px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-yellow-400">
              <span>{t.featuredProjects.viewAll}</span>
              <ArrowUpRightIcon className="h-4 w-4" />
            </div>
          </Link>
        </motion.div>
      </div>
    </Layout>
  );
};

export default FeaturedProjects;
