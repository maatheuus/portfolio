'use client';

import { TranslateIcon, type Icon } from '@phosphor-icons/react';
import Link from 'next/link';
import { twMerge } from 'tailwind-merge';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { formatSocialHref } from '@/src/i18n/siteContent';
import { socialHeaderIcons } from './socialIcons';

type LinkData = {
  href: string;
  icon: Icon;
  text: string;
};

export default function ContactLinks({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { settings } = useLanguage();

  const links: LinkData[] = settings.socialLinks
    .filter((item) => item.showInHeader)
    .map((item) => ({
      href: formatSocialHref(item.platform, item.url),
      icon: socialHeaderIcons[item.platform] || socialHeaderIcons.website,
      text: item.label,
    }));

  return (
    <div
      className={twMerge(
        'flex w-full flex-wrap items-center justify-between gap-3',
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-3">
        {links.map((link, index) => (
          <BlockLink key={`${link.href}-${index}`} {...link} />
        ))}
      </div>
      <LanguageToggle />
    </div>
  );
}

function LanguageToggle() {
  const { locale, t, toggleLocale } = useLanguage();

  return (
    <button
      onClick={toggleLocale}
      aria-label={t.languageToggle.ariaLabel}
      className="group flex items-center gap-2 rounded-full border border-primary-grey px-4 py-2 text-secondary-yellow transition-colors duration-300 hover:border-secondary-yellow hover:bg-primary-grey/5"
    >
      <TranslateIcon size={20} />
      <span className="text-sm font-medium uppercase">{locale}</span>
    </button>
  );
}

function BlockLink({ icon: Icon, text, href }: LinkData) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={text}
      title={text}
      className="group flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-primary-grey transition-colors duration-300 hover:border-secondary-yellow hover:bg-primary-grey/5 sm:h-auto sm:w-auto sm:px-4 sm:py-2"
    >
      <Icon
        size={20}
        className="text-primary-grey transition-colors duration-300 group-hover:text-secondary-yellow"
      />
      <span className="hidden text-sm font-medium text-primary-grey transition-colors duration-300 group-hover:text-secondary-yellow sm:inline">
        {text}
      </span>
    </Link>
  );
}
