import type { CollectionConfig } from 'payload';

export const Experiences: CollectionConfig = {
  slug: 'experiences',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'institutionOrCompany', 'type', 'period', 'order'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'work',
      options: [
        { label: 'Work Experience', value: 'work' },
        { label: 'Education / Course', value: 'education' },
      ],
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'institutionOrCompany',
      type: 'text',
      required: true,
      admin: {
        description: 'Company name or educational institution (e.g. Buzzvel, Frontend Masters, Udemy)',
      },
    },
    {
      name: 'period',
      type: 'text',
      required: true,
      admin: {
        description: 'e.g. 2024 - Present or 2023 - 2024',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      localized: true,
    },
    {
      name: 'technologies',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 0,
    },
  ],
};
