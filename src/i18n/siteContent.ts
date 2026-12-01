import { translations, type Locale, type Segment } from './translations';

export type Dictionary = (typeof translations)['en'];

export interface SiteLinks {
  linkedin: string;
  email: string;
  github: string;
}

export const defaultLinks: SiteLinks = {
  linkedin: 'https://www.linkedin.com/in/matheusmaat/',
  email: 'maat.mbx@gmail.com',
  github: 'https://github.com/maatheuus',
};

/** Payload field names must be identifiers: "Database & Tools" -> "Database_Tools". */
export const toFieldName = (key: string) => key.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');

export const isSegments = (value: unknown[]): value is Segment[] =>
  value.some((item) => typeof item === 'object' && item !== null);

type Json = Record<string, unknown>;

/**
 * Merges CMS values over the static dictionary. Anything missing or blank in the
 * CMS falls back to the static text, so the site never renders empty strings.
 */
export function resolveDictionary<T>(template: T, data: unknown): T {
  if (typeof template === 'string') {
    return (typeof data === 'string' && data.trim() !== '' ? data : template) as T;
  }

  if (Array.isArray(template)) {
    if (!Array.isArray(data) || data.length === 0) return template;
    const items = data as { text?: string | null; bold?: boolean | null }[];
    if (isSegments(template)) {
      return items.map((i) => (i.bold ? { bold: i.text ?? '' } : (i.text ?? ''))) as T;
    }
    return items.map((i) => i.text ?? '') as T;
  }

  const source = (data ?? {}) as Json;
  const out: Json = {};
  for (const [key, value] of Object.entries(template as Json)) {
    out[key] = resolveDictionary(value, source[toFieldName(key)]);
  }
  return out as T;
}

/** Inverse of resolveDictionary: static dictionary -> Payload global data (used by the seed). */
export function dictionaryToData(template: unknown): unknown {
  if (typeof template === 'string') return template;

  if (Array.isArray(template)) {
    if (isSegments(template)) {
      return template.map((s) =>
        typeof s === 'string' ? { text: s, bold: false } : { text: s.bold, bold: true },
      );
    }
    return (template as string[]).map((text) => ({ text }));
  }

  const out: Json = {};
  for (const [key, value] of Object.entries(template as Json)) {
    out[toFieldName(key)] = dictionaryToData(value);
  }
  return out;
}

export const staticDictionaries: Record<Locale, Dictionary> = translations;

/** Top-level array sections (e.g. loaderPhrases) are stored as `{ items: [...] }` in their tab. */
export function resolveSiteContent(locale: Locale, data: unknown): Dictionary {
  const template = staticDictionaries[locale] as unknown as Json;
  const source = (data ?? {}) as Json;
  const out: Json = {};
  for (const [key, value] of Object.entries(template)) {
    const raw = source[toFieldName(key)];
    out[key] = resolveDictionary(value, Array.isArray(value) ? (raw as Json | undefined)?.items : raw);
  }
  return out as Dictionary;
}

export function siteContentToData(locale: Locale): Json {
  const template = staticDictionaries[locale] as unknown as Json;
  const out: Json = {};
  for (const [key, value] of Object.entries(template)) {
    const data = dictionaryToData(value);
    out[toFieldName(key)] = Array.isArray(value) ? { items: data } : data;
  }
  return out;
}

export function resolveLinks(data: unknown): SiteLinks {
  const source = (data ?? {}) as Partial<Record<keyof SiteLinks, string | null>>;
  return {
    linkedin: source.linkedin?.trim() || defaultLinks.linkedin,
    email: source.email?.trim() || defaultLinks.email,
    github: source.github?.trim() || defaultLinks.github,
  };
}
