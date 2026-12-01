import config from '@payload-config';
import { getPayload, type Where } from 'payload';

import { allProjects } from '../components/UI/projectsPage/mock';
import { timelineData } from '../components/UI/timeline/utils';
import { projectsPt } from '../i18n/projectsTranslations';
import { timelineTranslationsPt } from '../i18n/timelineTranslations';
import {
  defaultLinks,
  resolveLinks,
  resolveSiteContent,
  staticDictionaries,
  type Dictionary,
  type SiteLinks,
} from '../i18n/siteContent';
import type { Experience, Media, Project } from '../payload-types';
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

export interface SiteContentData {
  dictionaries: Record<Locale, Dictionary>;
  links: SiteLinks;
}

/**
 * Fetches editable site texts and links. Missing/blank values (or an offline DB)
 * fall back to the static dictionary, so the site always renders.
 */
export async function getSiteContent(): Promise<SiteContentData> {
  const fallback: SiteContentData = {
    dictionaries: staticDictionaries,
    links: defaultLinks,
  };

  const payload = await getPayloadClient();
  if (!payload) return fallback;

  try {
    const [en, pt] = await Promise.all(
      (['en', 'pt'] as const).map((locale) =>
        payload.findGlobal({ slug: 'site-content', locale, fallbackLocale: false, depth: 0 }),
      ),
    );

    return {
      dictionaries: {
        en: resolveSiteContent('en', en),
        pt: resolveSiteContent('pt', pt),
      },
      links: resolveLinks(en?.links),
    };
  } catch (err) {
    console.warn('[Payload DAL] Could not load site content, using fallback:', err);
    return fallback;
  }
}
