'use client';

import HeadingTopText from '@/src/components/Layout/HeadingTopText';
import ContactGrid from '@/src/components/UI/contact/ContactGrid';
import ProjectCard from '@/src/components/UI/projectsPage/ProjectCard';
import ProjectFilters from '@/src/components/UI/projectsPage/ProjectFilters';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';

import type { LocalizedProjectsMap } from '../featuredProjects/FeaturedProjects';

interface ProjectsViewProps {
  /** Pre-fetched and localized projects from the server in both languages. */
  projects: LocalizedProjectsMap;
}

/**
 * Client component: handles category filtering and animated project list.
 * Receives pre-fetched project data from the server page component.
 */
const ProjectsView = ({ projects }: ProjectsViewProps) => {
  const { t, locale } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');

  const activeProjects = projects[locale] || projects.pt;

  const categories = [
    { value: 'All', label: t.projectsPage.categoryAll },
    { value: 'Full-Stack', label: 'Full-Stack' },
    { value: 'Front-End', label: 'Front-End' },
  ];

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? activeProjects
        : activeProjects.filter((p) => p.category === activeCategory),
    [activeCategory, activeProjects],
  );

  return (
    <main className="min-h-screen bg-primary-black text-primary-white">
      <section className="py-24 sm:py-32">
        <div className="container mx-auto max-w-5xl px-4 text-center">
          <HeadingTopText
            title={t.projectsPage.heading}
            description={t.projectsPage.description}
          />
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="container mx-auto max-w-6xl md:px-4">
          <ProjectFilters
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
          <motion.div layout className="flex flex-col gap-24 md:gap-32">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <section className="py-24 text-center">
        <ContactGrid />
      </section>
    </main>
  );
};

export default ProjectsView;
