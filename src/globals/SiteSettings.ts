import type { GlobalConfig } from 'payload';

import { getServerURL, safeRevalidate } from './revalidate';

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Links & Navegação',
  admin: {
    group: 'Site',
    description: 'Links sociais dinâmicos, barra de navegação inferior e textos da seção de contato.',
    livePreview: {
      url: () => `${getServerURL()}/contact`,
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
          label: 'Links Sociais',
          fields: [
            {
              name: 'socialLinks',
              label: 'Links Sociais & Contato',
              type: 'array',
              labels: {
                singular: 'Link Social',
                plural: 'Links Sociais',
              },
              admin: {
                description:
                  'Adicione, remova ou arraste para reordenar seus links. Você pode escolher onde cada link aparece.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      label: 'Plataforma / Ícone',
                      type: 'select',
                      required: true,
                      defaultValue: 'website',
                      admin: { width: '30%' },
                      options: [
                        { label: 'LinkedIn', value: 'linkedin' },
                        { label: 'Email', value: 'email' },
                        { label: 'GitHub', value: 'github' },
                        { label: 'Instagram', value: 'instagram' },
                        { label: 'X / Twitter', value: 'twitter' },
                        { label: 'YouTube', value: 'youtube' },
                        { label: 'WhatsApp', value: 'whatsapp' },
                        { label: 'Website / Outro', value: 'website' },
                      ],
                    },
                    {
                      name: 'label',
                      label: 'Texto do botão (Topo)',
                      type: 'text',
                      localized: true,
                      required: true,
                      admin: { width: '35%', placeholder: 'Connect with me' },
                    },
                    {
                      name: 'url',
                      label: 'URL ou Email',
                      type: 'text',
                      required: true,
                      admin: {
                        width: '35%',
                        placeholder: 'https://... ou email@exemplo.com',
                      },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'cardTitle',
                      label: 'Título no card (Contato)',
                      type: 'text',
                      admin: { width: '35%', placeholder: 'LinkedIn' },
                    },
                    {
                      name: 'description',
                      label: 'Descrição no card (Contato)',
                      type: 'text',
                      localized: true,
                      admin: { width: '65%', placeholder: 'My professional network' },
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'showInHeader',
                      label: 'Mostrar no topo da Home',
                      type: 'checkbox',
                      defaultValue: true,
                      admin: { width: '50%' },
                    },
                    {
                      name: 'showInContactGrid',
                      label: 'Mostrar nos cards de Contato',
                      type: 'checkbox',
                      defaultValue: true,
                      admin: { width: '50%' },
                    },
                  ],
                },
              ],
            },
            {
              name: 'githubUsername',
              label: 'Usuário do GitHub (Card de contribuições)',
              type: 'text',
              defaultValue: 'maatheuus',
              admin: {
                description: 'Usado no card interativo do GitHub com gráfico de contribuições e estatísticas.',
              },
            },
          ],
        },
        {
          label: 'Navegação',
          fields: [
            {
              name: 'navLinks',
              label: 'Itens da Barra de Navegação',
              type: 'array',
              labels: {
                singular: 'Item de Menu',
                plural: 'Itens de Menu',
              },
              admin: {
                description:
                  'Adicione links para novas páginas criadas na coleção Pages (ex: /uses, /now) ou reordene o menu.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'label',
                      label: 'Rótulo',
                      type: 'text',
                      localized: true,
                      required: true,
                      admin: { width: '35%' },
                    },
                    {
                      name: 'href',
                      label: 'Rota (URL)',
                      type: 'text',
                      required: true,
                      admin: { width: '35%', placeholder: '/about ou /minha-pagina' },
                    },
                    {
                      name: 'icon',
                      label: 'Ícone (Mobile)',
                      type: 'select',
                      defaultValue: 'file',
                      admin: { width: '30%' },
                      options: [
                        { label: 'Home (Casa)', value: 'home' },
                        { label: 'User (Pessoa)', value: 'user' },
                        { label: 'Suitcase (Maleta)', value: 'suitcase' },
                        { label: 'Desktop (Projetos)', value: 'desktop' },
                        { label: 'Contact (Agenda)', value: 'contact' },
                        { label: 'Page (Documento)', value: 'file' },
                        { label: 'Sparkle (Destaque)', value: 'sparkle' },
                        { label: 'Camera (Galeria)', value: 'camera' },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Textos de Contato',
          fields: [
            {
              name: 'contactPageTitle',
              label: 'Título da página /contact',
              type: 'text',
              localized: true,
            },
            {
              name: 'contactPageDescription',
              label: 'Descrição da página /contact',
              type: 'textarea',
              localized: true,
            },
            {
              name: 'contactGridHeading',
              label: 'Título do bloco "Vamos Conversar"',
              type: 'text',
              localized: true,
            },
            {
              name: 'contactGridDescription',
              label: 'Descrição do bloco "Vamos Conversar"',
              type: 'textarea',
              localized: true,
            },
          ],
        },
      ],
    },
  ],
};
