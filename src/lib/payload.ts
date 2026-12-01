import config from '@payload-config';
import { getPayload, type Where } from 'payload';

import { allProjects } from '../components/UI/projectsPage/mock';
import { timelineData } from '../components/UI/timeline/utils';
import { projectsPt } from '../i18n/projectsTranslations';
import { timelineTranslationsPt } from '../i18n/timelineTranslations';
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical';
import {
  getDefaultAbout,
  getDefaultCmsBundle,
  getDefaultHome,
  getDefaultSiteSettings,
  type AboutData,
  type CmsBundle,
  type HomeData,
  type NavIconKey,
  type SiteSettingsData,
  type SkillIconKey,
  type SocialPlatform,
} from '../i18n/siteContent';
import type { Experience, Media, Page, Project } from '../payload-types';
import type { ImageProps } from '../components/UI/Gallery';
import { basketImg, photos, poaImg } from '../util/imageData';
import type { CarouselImage } from '../components/UI/ProjectsCarousel';

export type Locale = 'pt' | 'en';

export interface LocalizedProject {
  slug: string;
  category: string;
  status: string;
  featured: boolean;
  title: string;
  tagline: string;
  role: string;
  year: string;
  shortChallenge: string;
  shortSolution: string;
  challenge: string;
  solution: string;
  features: string[];
  /** Supports both StaticImageData (from static mock) and string URLs (from Payload CMS). */
  images: CarouselImage[];
  tags: string[];
  live?: string;
  github?: string;
}

export interface LocalizedExperience {
  type: 'work' | 'education';
  title: string;
  company?: string;
  institution?: string;
  period: string;
  description: string;
  technologies: string[];
}

export type { ImageProps };

/**
 * Safely initializes the Payload client on the server.
 * Returns null if DATABASE_URI is missing or database is unreachable.
 */
export async function getPayloadClient() {
  try {
    if (!process.env.DATABASE_URI) return null;
    return await getPayload({ config });
  } catch (err) {
    console.warn('[Payload DAL] Could not initialize Payload client, using fallback:', err);
    return null;
  }
}

/**
 * Helper to extract URL string from a Media relation or raw ID
 */
function getMediaUrl(media: number | Media): string {
  if (typeof media === 'object' && media !== null && 'url' in media && typeof media.url === 'string') {
    return media.url;
  }
  return '';
}

/**
 * Fetches all projects with localization and fallback.
 */
export async function getProjects(options?: {
  locale?: Locale;
  featuredOnly?: boolean;
}): Promise<LocalizedProject[]> {
  const locale = options?.locale || 'pt';
  const payload = await getPayloadClient();

  if (payload) {
    try {
      const where: Where = {};
      if (options?.featuredOnly) {
        where.featured = { equals: true };
      }

      const result = await payload.find({
        collection: 'projects',
        locale,
        where,
        sort: 'order',
        depth: 1,
      });

      if (result.docs.length > 0) {
        return (result.docs as Project[]).map((doc) => ({
          slug: doc.slug,
          category: doc.category || 'Full-Stack',
          status: doc.status || 'completed',
          featured: Boolean(doc.featured),
          title: doc.title,
          tagline: doc.tagline || '',
          role: doc.role || '',
          year: doc.year || '',
          shortChallenge: doc.shortChallenge || '',
          shortSolution: doc.shortSolution || '',
          challenge: doc.challenge || '',
          solution: doc.solution || '',
          features: Array.isArray(doc.features)
            ? doc.features.map((f) => f.feature)
            : [],
          tags: Array.isArray(doc.tags)
            ? doc.tags.map((t) => t.tag)
            : [],
          images: Array.isArray(doc.images)
            ? doc.images
                .map((img) => getMediaUrl(img))
                .filter((url): url is string => Boolean(url))
            : [],
          live: doc.liveUrl || undefined,
          github: doc.githubUrl || undefined,
        }));
      }
    } catch (err) {
      console.warn('[Payload DAL] getProjects failed, falling back to static data:', err);
    }
  }

  // Fallback to static mock data
  const staticProjects: LocalizedProject[] = allProjects.map((proj) => {
    if (locale === 'en') {
      return {
        ...proj,
        github: (proj as { github?: string }).github,
      };
    }
    const pt = projectsPt[proj.slug] || {};
    return {
      ...proj,
      ...pt,
      features: pt.features || proj.features,
      github: (proj as { github?: string }).github,
    };
  });

  return options?.featuredOnly
    ? staticProjects.filter((p) => p.featured)
    : staticProjects;
}

/**
 * Fetches a single project by slug with localization and fallback.
 */
export async function getProjectBySlug(
  slug: string,
  options?: { locale?: Locale },
): Promise<LocalizedProject | null> {
  const locale = options?.locale || 'pt';
  const payload = await getPayloadClient();

  if (payload) {
    try {
      const result = await payload.find({
        collection: 'projects',
        where: {
          slug: {
            equals: slug,
          },
        },
        locale,
        limit: 1,
        depth: 1,
      });

      if (result.docs.length > 0) {
        const doc = result.docs[0] as Project;
        return {
          slug: doc.slug,
          category: doc.category || 'Full-Stack',
          status: doc.status || 'completed',
          featured: Boolean(doc.featured),
          title: doc.title,
          tagline: doc.tagline || '',
          role: doc.role || '',
          year: doc.year || '',
          shortChallenge: doc.shortChallenge || '',
          shortSolution: doc.shortSolution || '',
          challenge: doc.challenge || '',
          solution: doc.solution || '',
          features: Array.isArray(doc.features)
            ? doc.features.map((f) => f.feature)
            : [],
          tags: Array.isArray(doc.tags)
            ? doc.tags.map((t) => t.tag)
            : [],
          images: Array.isArray(doc.images)
            ? doc.images
                .map((img) => getMediaUrl(img))
                .filter((url): url is string => Boolean(url))
            : [],
          live: doc.liveUrl || undefined,
          github: doc.githubUrl || undefined,
        };
      }
    } catch (err) {
      console.warn(`[Payload DAL] getProjectBySlug(${slug}) failed, falling back:`, err);
    }
  }

  // Fallback
  const found = allProjects.find((p) => p.slug === slug);
  if (!found) return null;

  if (locale === 'en') {
    return {
      ...found,
      github: (found as { github?: string }).github,
    };
  }
  const pt = projectsPt[slug] || {};
  return {
    ...found,
    ...pt,
    features: pt.features || found.features,
    github: (found as { github?: string }).github,
  };
}

/**
 * Fetches experiences / timeline with localization and fallback.
 */
export async function getExperiences(options?: {
  locale?: Locale;
}): Promise<LocalizedExperience[]> {
  const locale = options?.locale || 'pt';
  const payload = await getPayloadClient();

  if (payload) {
    try {
      const result = await payload.find({
        collection: 'experiences',
        locale,
        sort: 'order',
        limit: 100,
      });

      if (result.docs.length > 0) {
        return (result.docs as Experience[]).map((doc) => ({
          type: doc.type,
          title: doc.title,
          company: doc.type === 'work' ? doc.institutionOrCompany : undefined,
          institution: doc.type === 'education' ? doc.institutionOrCompany : undefined,
          period: doc.period,
          description: doc.description,
          technologies: Array.isArray(doc.technologies)
            ? doc.technologies.map((t) => t.name)
            : [],
        }));
      }
    } catch (err) {
      console.warn('[Payload DAL] getExperiences failed, falling back:', err);
    }
  }

  // Fallback
  return timelineData.map((item, index) => {
    if (locale === 'en') return item as LocalizedExperience;
    const pt = timelineTranslationsPt[index] || {};
    return {
      ...item,
      title: pt.title ?? item.title,
      description: pt.description ?? item.description,
    } as LocalizedExperience;
  });
}

/**
 * Fetches gallery photos with fallback.
 */
export async function getGalleryImages(category?: string): Promise<ImageProps[]> {
  const payload = await getPayloadClient();

  if (payload) {
    try {
      const where: Where = {};
      if (category && category !== 'All') {
        where.category = { equals: category };
      } else {
        where.category = { in: ['Nature', 'Basketball', 'Porto Alegre'] };
      }

      const result = await payload.find({
        collection: 'media',
        where,
        limit: 100,
      });

      if (result.docs.length > 0) {
        return (result.docs as Media[]).map((doc) => ({
          src: doc.url || '',
          thumbnail: doc.sizes?.thumbnail?.url || doc.url || '',
          width: doc.width || 1200,
          height: doc.height || 800,
          caption: doc.caption || doc.alt,
          category: doc.category || 'Nature',
        }));
      }
    } catch (err) {
      console.warn('[Payload DAL] getGalleryImages failed, falling back:', err);
    }
  }

  // Fallback
  const allImages = [...basketImg, ...poaImg, ...photos];
  if (!category || category === 'All') return allImages;
  return allImages.filter((img) => img.category === category);
}

const str = (val: unknown, fallback: string): string =>
  typeof val === 'string' && val.trim() !== '' ? val : fallback;

function mapHomeGlobal(raw: Record<string, unknown> | null | undefined, locale: Locale): HomeData {
  const def = getDefaultHome(locale);
  if (!raw) return def;

  const rawHighlights = Array.isArray(raw.highlights) ? raw.highlights : [];
  const highlights =
    rawHighlights.length > 0
      ? rawHighlights.map((item: Record<string, unknown>) => ({
          prefix: typeof item.prefix === 'string' ? item.prefix : '',
          label: typeof item.label === 'string' ? item.label : '',
          suffix: typeof item.suffix === 'string' ? item.suffix : '',
          tooltip: typeof item.tooltip === 'string' ? item.tooltip : '',
          url: typeof item.url === 'string' ? item.url : '',
        }))
      : def.highlights;

  const rawCats = Array.isArray(raw.skillCategories) ? raw.skillCategories : [];
  const skillCategories =
    rawCats.length > 0
      ? rawCats.map((cat: Record<string, unknown>) => ({
          title: typeof cat.title === 'string' ? cat.title : '',
          icon: (typeof cat.icon === 'string' ? cat.icon : 'code') as SkillIconKey,
          skills: Array.isArray(cat.skills)
            ? cat.skills
                .map((s: Record<string, unknown>) => (typeof s.name === 'string' ? s.name : ''))
                .filter(Boolean)
            : [],
        }))
      : def.skillCategories;

  return {
    heroHeading: str(raw.heroHeading, def.heroHeading),
    heroSubtext: str(raw.heroSubtext, def.heroSubtext),
    besidesIntro: str(raw.besidesIntro, def.besidesIntro),
    highlights,
    skillsHeading: str(raw.skillsHeading, def.skillsHeading),
    skillsDescription: str(raw.skillsDescription, def.skillsDescription),
    skillCategories,
    featuredProjectsHeading: str(raw.featuredProjectsHeading, def.featuredProjectsHeading),
    featuredProjectsDescription: str(
      raw.featuredProjectsDescription,
      def.featuredProjectsDescription,
    ),
  };
}

function mapAboutGlobal(raw: Record<string, unknown> | null | undefined, locale: Locale): AboutData {
  const def = getDefaultAbout(locale);
  if (!raw) return def;

  const bio = raw.bio as SerializedEditorState | null | undefined;
  const hasBio = Boolean(bio?.root?.children?.length);
  const milestone = (raw.milestone ?? {}) as Record<string, unknown>;
  const rawGalleries = Array.isArray(raw.galleries) ? raw.galleries : [];

  const galleries =
    rawGalleries.length > 0
      ? rawGalleries.map((g: Record<string, unknown>) => ({
          title: typeof g.title === 'string' ? g.title : '',
          mobileTitle: typeof g.mobileTitle === 'string' ? g.mobileTitle : undefined,
          category: (g.category || 'Nature') as 'Basketball' | 'Porto Alegre' | 'Nature',
        }))
      : def.galleries;

  return {
    title: str(raw.title, def.title),
    description: str(raw.description, def.description),
    bio: hasBio ? (bio as SerializedEditorState) : def.bio,
    milestone: {
      label: str(milestone.label, def.milestone.label),
      tooltip: str(milestone.tooltip, def.milestone.tooltip),
      suffix: str(milestone.suffix, def.milestone.suffix),
    },
    breaksIntro: str(raw.breaksIntro, def.breaksIntro),
    galleries,
  };
}

function mapSettingsGlobal(
  raw: Record<string, unknown> | null | undefined,
  locale: Locale,
): SiteSettingsData {
  const def = getDefaultSiteSettings(locale);
  if (!raw) return def;

  const rawSocial = Array.isArray(raw.socialLinks) ? raw.socialLinks : [];
  const socialLinks =
    rawSocial.length > 0
      ? rawSocial.map((item: Record<string, unknown>) => ({
          platform: (item.platform || 'website') as SocialPlatform,
          label: typeof item.label === 'string' ? item.label : '',
          cardTitle:
            typeof item.cardTitle === 'string' && item.cardTitle.trim()
              ? item.cardTitle
              : typeof item.label === 'string'
                ? item.label
                : '',
          description: typeof item.description === 'string' ? item.description : '',
          url: typeof item.url === 'string' ? item.url : '',
          showInHeader: item.showInHeader !== false,
          showInContactGrid: item.showInContactGrid !== false,
        }))
      : def.socialLinks;

  const rawNav = Array.isArray(raw.navLinks) ? raw.navLinks : [];
  const navLinks =
    rawNav.length > 0
      ? rawNav.map((item: Record<string, unknown>) => ({
          label: typeof item.label === 'string' ? item.label : '',
          href: typeof item.href === 'string' ? item.href : '/',
          icon: (item.icon || 'file') as NavIconKey,
        }))
      : def.navLinks;

  return {
    socialLinks,
    githubUsername: str(raw.githubUsername, def.githubUsername),
    navLinks,
    contactPageTitle: str(raw.contactPageTitle, def.contactPageTitle),
    contactPageDescription: str(raw.contactPageDescription, def.contactPageDescription),
    contactGridHeading: str(raw.contactGridHeading, def.contactGridHeading),
    contactGridDescription: str(raw.contactGridDescription, def.contactGridDescription),
  };
}

/**
 * Fetches all site globals (Home, About, SiteSettings) for both locales with static fallbacks.
 */
export async function getCmsBundle(): Promise<CmsBundle> {
  const fallback = getDefaultCmsBundle();
  const payload = await getPayloadClient();
  if (!payload) return fallback;

  try {
    const [homeEn, homePt, aboutEn, aboutPt, settingsEn, settingsPt] = await Promise.all([
      payload.findGlobal({ slug: 'home' as never, locale: 'en', fallbackLocale: 'pt', depth: 0 }),
      payload.findGlobal({ slug: 'home' as never, locale: 'pt', fallbackLocale: 'en', depth: 0 }),
      payload.findGlobal({ slug: 'about' as never, locale: 'en', fallbackLocale: 'pt', depth: 0 }),
      payload.findGlobal({ slug: 'about' as never, locale: 'pt', fallbackLocale: 'en', depth: 0 }),
      payload.findGlobal({
        slug: 'site-settings' as never,
        locale: 'en',
        fallbackLocale: 'pt',
        depth: 0,
      }),
      payload.findGlobal({
        slug: 'site-settings' as never,
        locale: 'pt',
        fallbackLocale: 'en',
        depth: 0,
      }),
    ]);

    return {
      home: {
        en: mapHomeGlobal(homeEn as Record<string, unknown>, 'en'),
        pt: mapHomeGlobal(homePt as Record<string, unknown>, 'pt'),
      },
      about: {
        en: mapAboutGlobal(aboutEn as Record<string, unknown>, 'en'),
        pt: mapAboutGlobal(aboutPt as Record<string, unknown>, 'pt'),
      },
      settings: {
        en: mapSettingsGlobal(settingsEn as Record<string, unknown>, 'en'),
        pt: mapSettingsGlobal(settingsPt as Record<string, unknown>, 'pt'),
      },
    };
  } catch (err) {
    console.warn('[Payload DAL] Could not load CMS globals, using fallback:', err);
    return fallback;
  }
}

export interface LocalizedPageData {
  en: Page;
  pt: Page;
}

/**
 * Fetches a dynamic page by slug for both locales.
 */
export async function getPageBySlug(slug: string): Promise<LocalizedPageData | null> {
  const payload = await getPayloadClient();
  if (!payload) return null;

  try {
    const [resEn, resPt] = await Promise.all([
      payload.find({
        collection: 'pages' as never,
        where: { slug: { equals: slug } },
        locale: 'en',
        fallbackLocale: 'pt',
        limit: 1,
      }),
      payload.find({
        collection: 'pages' as never,
        where: { slug: { equals: slug } },
        locale: 'pt',
        fallbackLocale: 'en',
        limit: 1,
      }),
    ]);

    const docEn = resEn.docs[0] as Page | undefined;
    const docPt = resPt.docs[0] as Page | undefined;
    if (!docEn || !docPt) return null;
    if (docEn.status === 'draft') return null;

    return { en: docEn, pt: docPt };
  } catch (err) {
    console.warn(`[Payload DAL] getPageBySlug("${slug}") failed:`, err);
    return null;
  }
}
