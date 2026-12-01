import { revalidatePath } from 'next/cache';
import type { Field, GlobalConfig, Tab } from 'payload';

import { isSegments, toFieldName } from '../i18n/siteContent';
import { translations } from '../i18n/translations';

const humanize = (key: string) =>
  key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[-_]/g, ' ')
    .replace(/^./, (c) => c.toUpperCase());

/** Builds localized CMS fields that mirror the shape of the static dictionary. */
const buildFields = (template: Record<string, unknown>): Field[] =>
  Object.entries(template).map(([key, value]): Field => {
    const name = toFieldName(key);
    const label = humanize(key);

    if (typeof value === 'string') {
      return value.length > 90
        ? { name, label, type: 'textarea', localized: true }
        : { name, label, type: 'text', localized: true };
    }

    if (Array.isArray(value)) {
      return {
        name,
        label,
        type: 'array',
        localized: true,
        admin: isSegments(value)
          ? { description: 'Texto em partes. Marque "Bold" para destacar em negrito. Mantenha os espaços.' }
          : undefined,
        fields: isSegments(value)
          ? [
              { name: 'text', type: 'text', required: true },
              { name: 'bold', type: 'checkbox', defaultValue: false },
            ]
          : [{ name: 'text', type: 'text', required: true }],
      };
    }

    return {
      name,
      label,
      type: 'group',
      fields: buildFields(value as Record<string, unknown>),
    };
  });

const textTabs: Tab[] = Object.entries(translations.en).map(([key, value]) => {
  const fields = Array.isArray(value)
    ? buildFields({ items: value })
    : buildFields(value as Record<string, unknown>);

  return { name: toFieldName(key), label: humanize(key), fields };
});

export const SiteContent: GlobalConfig = {
  slug: 'site-content',
  label: 'Site Content',
  admin: {
    description: 'Textos e links fixos do site. Campo vazio usa o texto padrão do código.',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidatePath('/', 'layout');
        } catch {
          // Outside a Next.js request (e.g. `yarn seed`) there is no cache to revalidate.
        }
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'links',
          label: 'Links',
          fields: [
            { name: 'linkedin', type: 'text', admin: { description: 'URL completa do LinkedIn' } },
            { name: 'email', type: 'text', admin: { description: 'Apenas o endereço, sem "mailto:"' } },
            { name: 'github', type: 'text', admin: { description: 'URL do perfil, ex: https://github.com/usuario' } },
          ],
        },
        ...textTabs,
      ],
    },
  ],
};
