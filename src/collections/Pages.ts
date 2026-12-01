import type { CollectionConfig } from 'payload';

import { getServerURL, safeRevalidate } from '../globals/revalidate';

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Página',
    plural: 'Páginas',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Conteúdo',
    defaultColumns: ['title', 'slug', 'status', 'updatedAt'],
    description:
      'Crie novas páginas dinâmicas montando blocos (Hero, Texto Rico, Galeria, Botões e Contato).',
    livePreview: {
      url: ({ data }) => `${getServerURL()}/${data?.slug || ''}`,
    },
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        safeRevalidate('/', 'layout');
        if (doc?.slug) {
          safeRevalidate(`/${doc.slug}`, 'page');
        }
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'title',
          label: 'Título da Página',
          type: 'text',
          localized: true,
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'slug',
          label: 'Slug (URL)',
          type: 'text',
          required: true,
          unique: true,
          admin: {
            width: '30%',
            description: 'Ex: "uses" ou "now" → acessível em /uses',
          },
        },
        {
          name: 'status',
          label: 'Status',
          type: 'select',
          defaultValue: 'published',
          required: true,
          admin: { width: '20%' },
          options: [
            { label: 'Publicada', value: 'published' },
            { label: 'Rascunho', value: 'draft' },
          ],
        },
      ],
    },
    {
      name: 'description',
      label: 'Descrição (SEO)',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'layout',
      label: 'Blocos da Página',
      type: 'blocks',
      labels: {
        singular: 'Bloco',
        plural: 'Blocos',
      },
      blocks: [
        {
          slug: 'hero',
          labels: {
            singular: 'Hero / Cabeçalho',
            plural: 'Heros / Cabeçalhos',
          },
          fields: [
            {
              name: 'heading',
              label: 'Título',
              type: 'text',
              localized: true,
              required: true,
            },
            {
              name: 'subheading',
              label: 'Subtítulo',
              type: 'textarea',
              localized: true,
            },
            {
              name: 'showContactLinks',
              label: 'Exibir barra de links sociais no topo',
              type: 'checkbox',
              defaultValue: false,
            },
          ],
        },
        {
          slug: 'richText',
          labels: {
            singular: 'Texto Rico',
            plural: 'Textos Ricos',
          },
          fields: [
            {
              name: 'heading',
              label: 'Título da seção (opcional)',
              type: 'text',
              localized: true,
            },
            {
              name: 'content',
              label: 'Conteúdo',
              type: 'richText',
              localized: true,
              required: true,
            },
          ],
        },
        {
          slug: 'imageGallery',
          labels: {
            singular: 'Galeria de Fotos',
            plural: 'Galerias de Fotos',
          },
          fields: [
            {
              name: 'heading',
              label: 'Título da Galeria (opcional)',
              type: 'text',
              localized: true,
            },
            {
              name: 'category',
              label: 'Categoria das Fotos',
              type: 'select',
              defaultValue: 'All',
              options: [
                { label: 'Todas', value: 'All' },
                { label: 'Natureza', value: 'Nature' },
                { label: 'Basquete', value: 'Basketball' },
                { label: 'Porto Alegre', value: 'Porto Alegre' },
                { label: 'Projetos', value: 'Project' },
              ],
            },
          ],
        },
        {
          slug: 'cta',
          labels: {
            singular: 'Chamada com Botões (CTA)',
            plural: 'Chamadas com Botões (CTA)',
          },
          fields: [
            {
              name: 'heading',
              label: 'Título',
              type: 'text',
              localized: true,
              required: true,
            },
            {
              name: 'description',
              label: 'Descrição',
              type: 'textarea',
              localized: true,
            },
            {
              name: 'buttons',
              label: 'Botões',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'label',
                      label: 'Texto do botão',
                      type: 'text',
                      localized: true,
                      required: true,
                      admin: { width: '40%' },
                    },
                    {
                      name: 'url',
                      label: 'Link',
                      type: 'text',
                      required: true,
                      admin: { width: '40%', placeholder: '/projects ou https://...' },
                    },
                    {
                      name: 'style',
                      label: 'Estilo',
                      type: 'select',
                      defaultValue: 'primary',
                      admin: { width: '20%' },
                      options: [
                        { label: 'Destaque (Amarelo)', value: 'primary' },
                        { label: 'Secundário (Borda)', value: 'secondary' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          slug: 'contactGrid',
          labels: {
            singular: 'Grade de Contato',
            plural: 'Grades de Contato',
          },
          fields: [
            {
              name: 'showHeading',
              label: 'Exibir título e descrição do bloco',
              type: 'checkbox',
              defaultValue: true,
            },
          ],
        },
      ],
    },
  ],
};
