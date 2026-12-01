# AI Context & Project Documentation

## Project Overview & Business Logic
`temp-portfolio` is a personal developer portfolio built to showcase software projects, photography gallery, professional timeline, skills, and contact information. It features full internationalization support (Portuguese and English) via a custom `LanguageContext`.

## Tech Stack
- **Framework:** [Next.js](https://nextjs.org/) 15.3.6 (App Router)
- **UI Library:** [React](https://react.dev/) 19.1.0
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.4.1, `tailwind-merge`, PostCSS
- **Animations & Smooth Scroll:** Framer Motion, Lenis (`@studio-freight/lenis`, `lenis`), `next-view-transitions`
- **Media & UI Components:** `yet-another-react-lightbox`, `react-photo-album`, `@phosphor-icons/react`
- **Package Manager:** Yarn 4.9.4 (Berry with `yarn.lock` and `nodeLinker: node-modules`)
- **Analytics:** `@vercel/analytics`
- **CMS:** [Payload CMS 3.x](https://payloadcms.com/) natively embedded in Next.js App Router
  - Database: PostgreSQL via `@payloadcms/db-postgres` (ready for Neon / Supabase serverless connection)
  - Rich Text: `@payloadcms/richtext-lexical`
  - Uploads / Media: `Media` collection with sharp support
  - Localization: Native i18n support for `pt` (default) and `en` with fallback

## Architecture & Directory Structure
- `app/(frontend)/`: Portfolio website routes (`/`, `/about`, `/contact`, `/gallery`, `/projects`, `/works`) isolated under their own `layout.tsx` to prevent style or layout leakage into the admin panel.
- `app/(payload)/`: Payload CMS routes:
  - `admin/[[...segments]]/`: Admin panel GUI (`/admin`)
  - `api/[...slug]/`: REST API endpoints (`/api/...`)
  - `api/graphql/`: GraphQL API (`/api/graphql`)
  - `api/graphql-playground/`: Interactive GraphQL playground
- `payload.config.ts`: Central Payload configuration, mapping collections, database adapter, secret, and TypeScript types output.
- `src/collections/`: Payload collections:
  - `Users.ts`: Admin authentication and user management
  - `Media.ts`: Uploaded assets and gallery photos with category tags
  - `Projects.ts`: Dynamic portfolio projects with localized fields (PT/EN), status, tags, and media relations
  - `Experiences.ts`: Work and education timeline items with localized descriptions
- `src/payload-types.ts`: Auto-generated TypeScript types from Payload schema (`yarn generate:types`).
- `src/seed/index.ts`: Idempotent seed script (`yarn seed`) that automatically migrates static projects, timeline, and gallery assets to Payload.
- `src/lib/payload.ts`: Data Access Layer (DAL) providing server-side fetchers (`getProjects`, `getProjectBySlug`, `getExperiences`, `getGalleryImages`) with automatic fallback to static files if the database is offline.
- `src/components/`: Reusable components divided into `Layout/` and `UI/`.
- `src/hooks/`: Custom React hooks (e.g., `useOutsideClick`).
- `src/i18n/`: Internationalization system with dictionary files and `LanguageContext`.

## Environment Variables
- `DATABASE_URI`: Connection string to PostgreSQL (Neon, Supabase or local Postgres).
- `PAYLOAD_SECRET`: Secret string used for encrypting session tokens and cookies.
- `SPOTIFY_*`: Spotify API credentials for music integration.

## Design Patterns & Coding Standards
- **Route Isolation:** Distinct route groups `(frontend)` and `(payload)` so admin styles and page transitions never conflict.
- **Component Design:** Modular, functional React components with explicit typing.
- **Client vs Server Components:** Clear separation with `'use client'` where hooks/interactivity are required.
- **Styling Rules:** Tailwind CSS utility classes, keeping styling declarative and responsive.
- **Code Style:** Early returns to reduce nesting, arrow functions for utilities/callbacks, functional React components.
- **Package Management:** Always use `yarn` commands; never alter lockfile format to npm or pnpm.
