import type { GlobalConfig } from 'payload';

import { getServerURL, safeRevalidate } from './revalidate';

export const About: GlobalConfig = {
  slug: 'about',
  label: 'About',
  admin: {
    group: 'Site',
    description: 'Conteúdo da página Sobre Mim com editor Rich Text (negrito, links, listas) e galerias.',
    livePreview: {
      url: () => `${getServerURL()}/about`,
    },
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidate('/', 'layout');
      },
    ],
  },
  fields: [
    {
      name: 'title',
      label: 'Título',
      type: 'text',
      localized: true,
      required: true,
    },
    {
      name: 'description',
      label: 'Subtítulo',
      type: 'text',
      localized: true,
    },
    {
      name: 'bio',
      label: 'Biografia (Rich Text)',
      type: 'richText',
      localized: true,
      admin: {
        description: 'Use negrito (Cmd+B), itálico e links diretamente no editor.',
      },
    },
    {
      name: 'milestone',
      label: 'Marco em destaque (com Tooltip)',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              label: 'Texto em destaque',
              type: 'text',
              localized: true,
              admin: { width: '50%' },
            },
            {
              name: 'tooltip',
              label: 'Tooltip',
              type: 'text',
              localized: true,
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'suffix',
          label: 'Continuação da frase',
          type: 'textarea',
          localized: true,
        },
      ],
    },
    {
      name: 'breaksIntro',
      label: 'Introdução das galerias',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'galleries',
      label: 'Galerias de Fotos',
      type: 'array',
      labels: {
        singular: 'Galeria',
        plural: 'Galerias',
      },
      admin: {
        description: 'Adicione ou reordene as galerias exibidas no final da página About.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              label: 'Título',
              type: 'text',
              localized: true,
              required: true,
              admin: { width: '40%' },
            },
            {
              name: 'mobileTitle',
              label: 'Título mobile (opcional)',
              type: 'text',
              localized: true,
              admin: { width: '35%' },
            },
            {
              name: 'category',
              label: 'Categoria da Galeria',
              type: 'select',
              required: true,
              defaultValue: 'Nature',
              admin: { width: '25%' },
              options: [
                { label: 'Basketball', value: 'Basketball' },
                { label: 'Porto Alegre', value: 'Porto Alegre' },
                { label: 'Nature', value: 'Nature' },
              ],
            },
          ],
        },
      ],
    },
  ],
};
