import type { CollectionConfig } from 'payload';

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'category', 'featured', 'order'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'URL-friendly identifier (e.g. vegcom, meeting-transcriber)',
      },
    },
    {
      name: 'category',
      type: 'text',
      defaultValue: 'Full-Stack',
      admin: {
        description: 'e.g. Full-Stack, Front-End, Desktop',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'completed',
      options: [
        { label: 'Completed', value: 'completed' },
        { label: 'In Progress', value: 'in-progress' },
        { label: 'Outdated', value: 'outdated' },
      ],
    },
    {
      name: 'role',
      type: 'text',
      localized: true,
      admin: {
        description: 'e.g. Full-Stack Developer, Frontend Engineer',
      },
    },
    {
      name: 'year',
      type: 'text',
      admin: {
        description: 'e.g. 2025, 2026',
      },
    },
    {
      name: 'tagline',
      type: 'text',
      localized: true,
    },
    {
      name: 'shortChallenge',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'shortSolution',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'challenge',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'solution',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'features',
      type: 'array',
      localized: true,
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'githubUrl',
      type: 'text',
    },
    {
      name: 'liveUrl',
      type: 'text',
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
    },
  ],
};
