'use client';

import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';
import HeadingTopText from '../../Layout/HeadingTopText';
import Layout from '../../Layout/Layout';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { formatSocialHref } from '@/src/i18n/siteContent';
import { socialCardIcons } from '../socialIcons';
import ContactCard from './ContactCard';
import GithubCard from './GithubCard';
import { containerVariants } from './utils';

interface ContactGridProps extends React.HTMLAttributes<HTMLDivElement> {
  isContactPage?: boolean;
}

export const ContactGrid = ({
  isContactPage,
  className,
  ...props
}: ContactGridProps) => {
  const { settings } = useLanguage();

  const links = settings.socialLinks
    .filter((item) => item.showInContactGrid)
    .map((item) => ({
      title: item.cardTitle || item.label,
      description: item.description,
      href: formatSocialHref(item.platform, item.url),
      icon: socialCardIcons[item.platform] || socialCardIcons.website,
      gridClass: '',
    }));

  return (
    <Layout className={twMerge('py-8 md:py-10 lg:py-16', className)} {...props}>
      <div className="container mx-auto max-w-4xl px-4 text-center">
        {!isContactPage && (
          <HeadingTopText
            title={settings.contactGridHeading}
            description={settings.contactGridDescription}
          />
        )}

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {links.map((link, idx) => (
            <ContactCard key={`${link.title}-${idx}`} {...link} icon={link.icon} />
          ))}
          {settings.githubUsername && <GithubCard />}
        </motion.div>
      </div>
    </Layout>
  );
};

export default ContactGrid;
