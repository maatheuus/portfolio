'use client';

import { motion } from 'framer-motion';

import {
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  DeviceMobileIcon,
  HardDrivesIcon,
  PaletteIcon,
  TerminalWindowIcon,
  WrenchIcon,
  type Icon,
} from '@phosphor-icons/react';
import { twMerge } from 'tailwind-merge';
import HeadingTopText from '../Layout/HeadingTopText';
import Layout from '../Layout/Layout';
import { useLanguage } from '@/src/i18n/LanguageContext';
import type { SkillIconKey } from '@/src/i18n/siteContent';

const skillIconMap: Record<SkillIconKey, Icon> = {
  code: CodeIcon,
  mobile: DeviceMobileIcon,
  backend: HardDrivesIcon,
  database: DatabaseIcon,
  cloud: CloudIcon,
  wrench: WrenchIcon,
  palette: PaletteIcon,
  terminal: TerminalWindowIcon,
};

const Skills = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const { home } = useLanguage();

  return (
    <Layout className={twMerge(' ', className)} {...props}>
      <div className="container mx-auto max-w-6xl px-4">
        <HeadingTopText title={home.skillsHeading} description={home.skillsDescription} />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="group flex flex-col rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg md:p-6 lg:col-span-2 lg:px-6 lg:py-2"
        >
          {home.skillCategories.map((category, index) => {
            const IconComponent = skillIconMap[category.icon] || CodeIcon;
            return (
              <motion.div
                key={`${category.title}-${index}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{
                  duration: 0.5,
                  delay: (index + 1) * 0.1,
                  ease: 'easeOut',
                }}
                className="flex flex-col py-4 md:py-6"
              >
                <div className="mb-5 flex items-center gap-4">
                  <IconComponent className="size-5 text-yellow-500 md:size-6" />
                  <h3 className="text-lg font-semibold text-zinc-100 md:text-xl">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={`${skill}-${skillIndex}`}
                      whileHover={{ scale: 1.08, y: -2 }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: (index + 1) * 0.1 + skillIndex * 0.08,
                      }}
                      className="tags"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </Layout>
  );
};

export default Skills;
