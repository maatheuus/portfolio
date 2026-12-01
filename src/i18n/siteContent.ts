import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';

import { translations, type Locale } from './translations';

export type Dictionary = (typeof translations)['en'];

export type SocialPlatform =
  | 'linkedin'
  | 'email'
  | 'github'
  | 'instagram'
  | 'twitter'
  | 'youtube'
  | 'whatsapp'
  | 'website';

export type NavIconKey =
  | 'home'
  | 'user'
  | 'suitcase'
  | 'desktop'
  | 'contact'
  | 'file'
  | 'sparkle'
  | 'camera';

export type SkillIconKey =
  | 'code'
  | 'mobile'
  | 'backend'
  | 'database'
  | 'cloud'
  | 'wrench'
  | 'palette'
  | 'terminal';

export interface HighlightItem {
  prefix?: string;
  label: string;
  suffix?: string;
  tooltip?: string;
  url?: string;
}

export interface SkillCategoryItem {
  title: string;
  icon: SkillIconKey;
  skills: string[];
}

export interface HomeData {
  heroHeading: string;
  heroSubtext: string;
  besidesIntro: string;
  highlights: HighlightItem[];
  skillsHeading: string;
  skillsDescription: string;
  skillCategories: SkillCategoryItem[];
  featuredProjectsHeading: string;
  featuredProjectsDescription: string;
}

export interface AboutGalleryItem {
  title: string;
  mobileTitle?: string;
  category: 'Basketball' | 'Porto Alegre' | 'Nature';
}

export interface AboutData {
  title: string;
  description: string;
  bio: SerializedEditorState | null;
  milestone: {
    label: string;
    tooltip: string;
    suffix: string;
  };
  breaksIntro: string;
  galleries: AboutGalleryItem[];
}

export interface SocialLinkItem {
  platform: SocialPlatform;
  label: string;
  cardTitle: string;
  description: string;
  url: string;
  showInHeader: boolean;
  showInContactGrid: boolean;
}

export interface NavLinkItem {
  label: string;
  href: string;
  icon: NavIconKey;
}

export interface SiteSettingsData {
  socialLinks: SocialLinkItem[];
  githubUsername: string;
  navLinks: NavLinkItem[];
  contactPageTitle: string;
  contactPageDescription: string;
  contactGridHeading: string;
  contactGridDescription: string;
}

export interface CmsBundle {
  home: Record<Locale, HomeData>;
  about: Record<Locale, AboutData>;
  settings: Record<Locale, SiteSettingsData>;
}

/** Helper to normalize email URLs to mailto: */
export function formatSocialHref(platform: SocialPlatform, url: string): string {
  const trimmed = url.trim();
  if (platform === 'email' && !trimmed.startsWith('mailto:')) {
    return `mailto:${trimmed}`;
  }
  return trimmed;
}

/** Builds a Lexical paragraph state from plain/bold segments (used for seed & fallback). */
export function segmentsToLexical(
  paragraphs: Array<Array<string | { bold: string }>>,
): SerializedEditorState {
  return {
    root: {
      type: 'root',
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
      children: paragraphs.map((segments) => ({
        type: 'paragraph',
        direction: 'ltr',
        format: '',
        indent: 0,
        textFormat: 0,
        textStyle: '',
        version: 1,
        children: segments.map((seg) => ({
          type: 'text',
          detail: 0,
          format: typeof seg === 'string' ? 0 : 1, // 1 = bold in Lexical
          mode: 'normal',
          style: '',
          text: typeof seg === 'string' ? seg : seg.bold,
          version: 1,
        })),
      })),
    },
  } as unknown as SerializedEditorState;
}

export function getDefaultHome(locale: Locale): HomeData {
  const t = translations[locale];
  return {
    heroHeading: t.home.heading,
    heroSubtext: t.home.subtext,
    besidesIntro: t.home.besides,
    highlights: [
      {
        prefix: t.home.photographer.prefix,
        label: t.home.photographer.label,
        tooltip: t.home.photographer.tooltip,
      },
      {
        prefix: t.home.musician.prefix,
        label: t.home.musician.label,
        tooltip: t.home.musician.tooltip,
      },
      {
        prefix: t.home.cook.prefix,
        label: t.home.cook.label,
        suffix: t.home.cook.suffix,
        tooltip: t.home.cook.tooltip,
      },
    ],
    skillsHeading: t.skills.heading,
    skillsDescription: t.skills.description,
    skillCategories: [
      {
        title: t.skills.categories.Frontend,
        icon: 'code',
        skills: [
          'Next.js',
          'React',
          'TypeScript',
          'TanStack Query',
          'React Hook Form',
          'Zod',
          'Tailwind CSS',
          'Framer Motion',
          'GSAP',
        ],
      },
      {
        title: t.skills.categories.Mobile,
        icon: 'mobile',
        skills: ['React Native', 'Expo', 'EAS (Build & Update)'],
      },
      {
        title: t.skills.categories.Backend,
        icon: 'backend',
        skills: ['Node.js', 'Nest.js', 'Express', 'Prisma'],
      },
      {
        title: t.skills.categories['Database & Tools'],
        icon: 'database',
        skills: ['MongoDB', 'PostgreSQL', 'Git & GitHub', 'Docker', 'Figma'],
      },
    ],
    featuredProjectsHeading: t.featuredProjects.heading,
    featuredProjectsDescription: t.featuredProjects.description,
  };
}

export function getDefaultAbout(locale: Locale): AboutData {
  const t = translations[locale];
  return {
    title: t.about.title,
    description: t.about.description,
    bio: segmentsToLexical([t.about.para1, [t.about.para2]]),
    milestone: {
      label: t.about.para3Label,
      tooltip: t.about.para3Tooltip,
      suffix: t.about.para3Suffix,
    },
    breaksIntro: t.about.para4,
    galleries: [
      { title: t.about.galleryBasketball, category: 'Basketball' },
      { title: t.about.galleryTrip, category: 'Porto Alegre' },
      {
        title: t.about.galleryPhotos,
        mobileTitle: t.about.galleryPhotosMobile,
        category: 'Nature',
      },
    ],
  };
}

export function getDefaultSiteSettings(locale: Locale): SiteSettingsData {
  const t = translations[locale];
  return {
    socialLinks: [
      {
        platform: 'linkedin',
        label: t.contactLinks.linkedin,
        cardTitle: 'LinkedIn',
        description: t.contactGrid.linkedinDesc,
        url: 'https://www.linkedin.com/in/matheusmaat/',
        showInHeader: true,
        showInContactGrid: true,
      },
      {
        platform: 'email',
        label: t.contactLinks.email,
        cardTitle: 'Email',
        description: t.contactGrid.emailDesc,
        url: 'maat.mbx@gmail.com',
        showInHeader: true,
        showInContactGrid: true,
      },
      {
        platform: 'github',
        label: t.contactLinks.github,
        cardTitle: 'GitHub',
        description: t.contactGrid.githubSeeCode,
        url: 'https://github.com/maatheuus',
        showInHeader: true,
        showInContactGrid: false,
      },
    ],
    githubUsername: 'maatheuus',
    navLinks: [
      { label: t.nav.home, href: '/', icon: 'home' },
      { label: t.nav.about, href: '/about', icon: 'user' },
      { label: t.nav.works, href: '/works', icon: 'suitcase' },
      { label: t.nav.projects, href: '/projects', icon: 'desktop' },
      { label: t.nav.contact, href: '/contact', icon: 'contact' },
    ],
    contactPageTitle: t.contact.title,
    contactPageDescription: t.contact.description,
    contactGridHeading: t.contactGrid.heading,
    contactGridDescription: t.contactGrid.description,
  };
}

export function getDefaultCmsBundle(): CmsBundle {
  return {
    home: { en: getDefaultHome('en'), pt: getDefaultHome('pt') },
    about: { en: getDefaultAbout('en'), pt: getDefaultAbout('pt') },
    settings: { en: getDefaultSiteSettings('en'), pt: getDefaultSiteSettings('pt') },
  };
}
