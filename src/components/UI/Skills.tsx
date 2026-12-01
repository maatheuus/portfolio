'use client';

import { motion } from 'framer-motion';

import {
  CodeIcon,
  DatabaseIcon,
  DeviceMobileIcon,
  HardDrivesIcon,
  type Icon,
} from '@phosphor-icons/react';
import { twMerge } from 'tailwind-merge';
import HeadingTopText from '../Layout/HeadingTopText';
import Layout from '../Layout/Layout';
import { useLanguage } from '@/src/i18n/LanguageContext';
import type { translations } from '@/src/i18n/translations';

const EASE = [0.22, 1, 0.36, 1] as const;

type Skill = {
  name: string;
};

type SkillCategory = {
  category: keyof (typeof translations)['en']['skills']['categories'];
  icon: Icon;
  skills: Skill[];
};

const skillsData: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: CodeIcon,
    skills: [
      { name: 'Next.js' },
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'TanStack Query' },
      { name: 'React Hook Form' },
      { name: 'Zod' },
      { name: 'Tailwind CSS' },
      { name: 'Framer Motion' },
      { name: 'GSAP' },
    ],
  },
  {
    category: 'Mobile',
    icon: DeviceMobileIcon,
    skills: [
      { name: 'React Native' },
      { name: 'Expo' },
      { name: 'EAS (Build & Update)' },
    ],
  },
  {
    category: 'Backend',
    icon: HardDrivesIcon,
    skills: [
      { name: 'Node.js' },
      { name: 'Nest.js' },
      { name: 'Express' },
      { name: 'Prisma' },
    ],
  },
  {
    category: 'Database & Tools',
    icon: DatabaseIcon,
    skills: [
      { name: 'MongoDB' },
      { name: 'PostgreSQL' },
      { name: 'Git & GitHub' },
      { name: 'Docker' },
      { name: 'Figma' },
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: EASE,
      staggerChildren: 0.06,
    },
  },
};

const categoryVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: EASE,
      staggerChildren: 0.025,
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.25, ease: EASE },
  },
};

const Skills = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const { t } = useLanguage();

  return (
    <Layout className={twMerge(' ', className)} {...props}>
      <div className="container mx-auto max-w-6xl px-4">
        <HeadingTopText title={t.skills.heading} description={t.skills.description} />

        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="group flex flex-col rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6 lg:col-span-2 lg:px-6 lg:py-2"
        >
          {skillsData.map((category) => (
            <motion.div
              key={category.category}
              variants={categoryVariants}
              className="flex flex-col py-4 md:py-6"
            >
              <div className="mb-5 flex items-center gap-4">
                <category.icon className="size-5 text-yellow-500 md:size-6" />
                <h3 className="text-lg font-semibold text-zinc-100 md:text-xl">
                  {t.skills.categories[category.category]}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={tagVariants}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="tags"
                  >
                    {skill.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
};

export default Skills;
