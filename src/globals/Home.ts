import type { GlobalConfig } from 'payload';

import { getServerURL, safeRevalidate } from './revalidate';

export const Home: GlobalConfig = {
  slug: 'home',
  label: 'Home',
  admin: {
    group: 'Site',
    description: 'Conteúdo da página inicial: Hero, destaques com tooltip/link e Skills.',
    livePreview: {
      url: () => `${getServerURL()}/`,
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
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            {
              name: 'heroHeading',
              label: 'Título Principal',
              type: 'textarea',
              localized: true,
              required: true,
            },
            {
              name: 'heroSubtext',
              label: 'Subtítulo',
              type: 'text',
              localized: true,
            },
            {
              name: 'besidesIntro',
              label: 'Introdução dos destaques',
              type: 'text',
              localized: true,
              admin: {
                description: 'Ex: "But besides that:" / "Mas além disso:"',
              },
            },
            {
              name: 'highlights',
              label: 'Destaques (Hobbies / Links com Tooltip)',
              type: 'array',
              localized: true,
              labels: {
                singular: 'Destaque',
                plural: 'Destaques',
              },
              admin: {
                description:
                  'Adicione, remova ou arraste para reordenar os itens exibidos abaixo do subtítulo.',
                initCollapsed: false,
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'prefix',
                      label: 'Prefixo',
                      type: 'text',
                      admin: {
                        width: '33%',
                        placeholder: "I'm a",
                      },
                    },
                    {
                      name: 'label',
                      label: 'Palavra em destaque',
                      type: 'text',
                      required: true,
                      admin: {
                        width: '34%',
                        placeholder: 'photographer.',
                      },
                    },
                    {
                      name: 'suffix',
                      label: 'Sufixo (opcional)',
                      type: 'text',
                      admin: {
                        width: '33%',
                        placeholder: 'too.',
                      },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'tooltip',
                      label: 'Tooltip ao passar o mouse',
                      type: 'text',
                      admin: {
                        width: '50%',
                      },
                    },
                    {
                      name: 'url',
                      label: 'Link (opcional)',
                      type: 'text',
                      admin: {
                        width: '50%',
                        placeholder: '/gallery ou https://...',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Skills',
          fields: [
            {
              name: 'skillsHeading',
              label: 'Título da seção Skills',
              type: 'text',
              localized: true,
            },
            {
              name: 'skillsDescription',
              label: 'Descrição da seção Skills',
              type: 'text',
              localized: true,
            },
            {
              name: 'skillCategories',
              label: 'Categorias de Skills',
              type: 'array',
              labels: {
                singular: 'Categoria',
                plural: 'Categorias',
              },
              admin: {
                description: 'Arraste para reordenar categorias ou adicione novas tecnologias.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'title',
                      label: 'Nome da Categoria',
                      type: 'text',
                      localized: true,
                      required: true,
                      admin: { width: '60%' },
                    },
                    {
                      name: 'icon',
                      label: 'Ícone',
                      type: 'select',
                      defaultValue: 'code',
                      admin: { width: '40%' },
                      options: [
                        { label: 'Code (Frontend)', value: 'code' },
                        { label: 'Mobile', value: 'mobile' },
                        { label: 'Server / Backend', value: 'backend' },
                        { label: 'Database', value: 'database' },
                        { label: 'Cloud / DevOps', value: 'cloud' },
                        { label: 'Tools / Wrench', value: 'wrench' },
                        { label: 'Design / Palette', value: 'palette' },
                        { label: 'Terminal', value: 'terminal' },
                      ],
                    },
                  ],
                },
                {
                  name: 'skills',
                  label: 'Tecnologias',
                  type: 'array',
                  labels: {
                    singular: 'Tecnologia',
                    plural: 'Tecnologias',
                  },
                  fields: [
                    {
                      name: 'name',
                      label: 'Nome',
                      type: 'text',
                      required: true,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Projetos em Destaque',
          fields: [
            {
              name: 'featuredProjectsHeading',
              label: 'Título da seção',
              type: 'text',
              localized: true,
            },
            {
              name: 'featuredProjectsDescription',
              label: 'Descrição da seção',
              type: 'textarea',
              localized: true,
            },
          ],
        },
      ],
    },
  ],
};
