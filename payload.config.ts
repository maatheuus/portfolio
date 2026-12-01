import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { buildConfig } from 'payload';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

import { Experiences } from './src/collections/Experiences';
import { Media } from './src/collections/Media';
import { Pages } from './src/collections/Pages';
import { Projects } from './src/collections/Projects';
import { Users } from './src/collections/Users';
import { About } from './src/globals/About';
import { Home } from './src/globals/Home';
import { SiteSettings } from './src/globals/SiteSettings';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  collections: [Users, Media, Projects, Experiences, Pages],
  globals: [Home, About, SiteSettings],
  localization: {
    locales: [
      {
        label: 'Português',
        code: 'pt',
      },
      {
        label: 'English',
        code: 'en',
      },
    ],
    defaultLocale: 'pt',
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-payload-secret-key-change-in-production',
  typescript: {
    outputFile: path.resolve(dirname, 'src/payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
});
