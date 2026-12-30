import fs from 'fs';
import path from 'path';
import { getPayload } from 'payload';
import { fileURLToPath } from 'url';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const rootDir = path.resolve(dirname, '../..');

// Load environment files before loading payload config
if (typeof process.loadEnvFile === 'function') {
  const envLocal = path.resolve(rootDir, '.env.local');
  const env = path.resolve(rootDir, '.env');
  if (fs.existsSync(envLocal)) process.loadEnvFile(envLocal);
  if (fs.existsSync(env)) process.loadEnvFile(env);
}

import {
  getDefaultAbout,
  getDefaultHome,
  getDefaultSiteSettings,
} from '../i18n/siteContent';
import { projectsSeedData } from './projectsData';
import { timelineData } from '../components/UI/timeline/utils';
import { projectsPt } from '../i18n/projectsTranslations';
import { timelineTranslationsPt } from '../i18n/timelineTranslations';

async function seed() {
  console.log('🌱 Starting Payload CMS seed process...\n');

  const { default: config } = await import('@payload-config');
  const payload = await getPayload({ config });

  // 1. Seed Default Admin User if not exists
  console.log('👤 Checking admin user...');
  const existingUsers = await payload.find({ collection: 'users', limit: 1 });

  if (existingUsers.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: { email: 'admin@maatmbx.dev', password: 'admin123456', name: 'Matheus' },
    });
    console.log('✅ Admin user created: admin@maatmbx.dev / admin123456 (change it!)');
  } else {
    console.log('ℹ️ Users already exist, skipping admin creation.');
  }

  // Seed Globals (Home, About, SiteSettings)
  const forceContent = process.argv.includes('--force-content');
  console.log('📝 Seeding Home, About and Site Settings globals...');

  // Home
  const existingHome = (await payload.findGlobal({
    slug: 'home' as never,
    locale: 'pt',
    fallbackLocale: false,
    depth: 0,
  })) as Record<string, unknown>;

  if (existingHome?.heroHeading && !forceContent) {
    console.log('  ℹ️ Home global already seeded (use --force-content to overwrite).');
  } else {
    const homePt = getDefaultHome('pt');
    const homeEn = getDefaultHome('en');

    const savedHomePt = (await payload.updateGlobal({
      slug: 'home' as never,
      locale: 'pt',
      data: {
        ...homePt,
        skillCategories: homePt.skillCategories.map((c) => ({
          title: c.title,
          icon: c.icon,
          skills: c.skills.map((name) => ({ name })),
        })),
      } as never,
    })) as { skillCategories?: Array<{ id?: string; skills?: Array<{ id?: string; name: string }> }> };

    await payload.updateGlobal({
      slug: 'home' as never,
      locale: 'en',
      data: {
        ...homeEn,
        skillCategories: homeEn.skillCategories.map((c, idx) => ({
          id: savedHomePt.skillCategories?.[idx]?.id,
          title: c.title,
          icon: c.icon,
          skills: c.skills.map((name, sIdx) => ({
            id: savedHomePt.skillCategories?.[idx]?.skills?.[sIdx]?.id,
            name,
          })),
        })),
      } as never,
    });
    console.log('  ✨ Home global seeded (pt & en)');
  }

  // About
  const existingAbout = (await payload.findGlobal({
    slug: 'about' as never,
    locale: 'pt',
    fallbackLocale: false,
    depth: 0,
  })) as Record<string, unknown>;

  if (existingAbout?.title && !forceContent) {
    console.log('  ℹ️ About global already seeded (use --force-content to overwrite).');
  } else {
    const aboutPt = getDefaultAbout('pt');
    const aboutEn = getDefaultAbout('en');

    const savedAboutPt = (await payload.updateGlobal({
      slug: 'about' as never,
      locale: 'pt',
      data: aboutPt as never,
    })) as { galleries?: Array<{ id?: string }> };

    await payload.updateGlobal({
      slug: 'about' as never,
      locale: 'en',
      data: {
        ...aboutEn,
        galleries: aboutEn.galleries.map((g, idx) => ({
          id: savedAboutPt.galleries?.[idx]?.id,
          ...g,
        })),
      } as never,
    });
    console.log('  ✨ About global seeded (pt & en)');
  }

  // Site Settings
  const existingSettings = (await payload.findGlobal({
    slug: 'site-settings' as never,
    locale: 'pt',
    fallbackLocale: false,
    depth: 0,
  })) as Record<string, unknown>;

  if (
    Array.isArray(existingSettings?.socialLinks) &&
    existingSettings.socialLinks.length > 0 &&
    !forceContent
  ) {
    console.log('  ℹ️ Site Settings global already seeded (use --force-content to overwrite).');
  } else {
    const settingsPt = getDefaultSiteSettings('pt');
    const settingsEn = getDefaultSiteSettings('en');

    const savedSettingsPt = (await payload.updateGlobal({
      slug: 'site-settings' as never,
      locale: 'pt',
      data: settingsPt as never,
    })) as {
      socialLinks?: Array<{ id?: string }>;
      navLinks?: Array<{ id?: string }>;
    };

    await payload.updateGlobal({
      slug: 'site-settings' as never,
      locale: 'en',
      data: {
        ...settingsEn,
        socialLinks: settingsEn.socialLinks.map((item, idx) => ({
          id: savedSettingsPt.socialLinks?.[idx]?.id,
          ...item,
        })),
        navLinks: settingsEn.navLinks.map((item, idx) => ({
          id: savedSettingsPt.navLinks?.[idx]?.id,
          ...item,
        })),
      } as never,
    });
    console.log('  ✨ Site Settings global seeded (pt & en)');
  }
  console.log('');

  // 2. Helper to get or upload media
  const uploadedMediaMap = new Map<string, number>();

  async function getOrUploadMedia(
    relativeDiskPath: string,
    alt: string,
    category: 'Project' | 'Nature' | 'Basketball' | 'Porto Alegre' = 'Project',
  ): Promise<number | null> {
    const fullPath = path.resolve(rootDir, relativeDiskPath);
    if (!fs.existsSync(fullPath)) {
      console.warn(`⚠️ File not found: ${fullPath}`);
      return null;
    }

    const fileName = path.basename(fullPath);
    if (uploadedMediaMap.has(fileName)) {
      return uploadedMediaMap.get(fileName)!;
    }

    // Check if already in Payload DB
    const existing = await payload.find({
      collection: 'media',
      where: {
        filename: {
          equals: fileName,
        },
      },
      limit: 1,
    });

    if (existing.totalDocs > 0) {
      uploadedMediaMap.set(fileName, existing.docs[0].id);
      return existing.docs[0].id;
    }

    try {
      const doc = await payload.create({
        collection: 'media',
        data: {
          alt,
          category,
        },
        filePath: fullPath,
      });
      uploadedMediaMap.set(fileName, doc.id);
      return doc.id;
    } catch (err) {
      console.error(`❌ Failed to upload ${fileName}:`, err);
      return null;
    }
  }

  // 3. Seed Gallery Images
  console.log('\n📸 Seeding gallery images...');
  const galleryFolders: {
    folder: string;
    category: 'Nature' | 'Basketball' | 'Porto Alegre';
  }[] = [
    { folder: 'src/assets/images/photos', category: 'Nature' },
    { folder: 'src/assets/images/basquete', category: 'Basketball' },
    { folder: 'src/assets/images/portoAlegre', category: 'Porto Alegre' },
  ];

  for (const { folder, category } of galleryFolders) {
    const folderPath = path.resolve(rootDir, folder);
    if (fs.existsSync(folderPath)) {
      const files = fs.readdirSync(folderPath).filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f));
      for (const file of files) {
        const mediaId = await getOrUploadMedia(
          path.join(folder, file),
          `${category} gallery image - ${file}`,
          category,
        );
        if (mediaId) {
          console.log(`  🖼️ [${category}] ${file} -> Media ID ${mediaId}`);
        }
      }
    }
  }

  // 4. Seed Projects
  console.log('\n🚀 Seeding projects...');
  const projectFolderMap: Record<string, string> = {
    'arcana-docs': 'src/assets/projectsImgs/arcana-docs',
    vegcom: 'src/assets/projectsImgs/vegcom',
    'meeting-transcriber': 'src/assets/projectsImgs/meeting-transcriber',
    'movie-life': 'src/assets/projectsImgs/movie-life',
    'book-life': 'src/assets/projectsImgs/book-life',
    'hotel-trillo': 'src/assets/projectsImgs/trillo-hotel',
  };

  for (let i = 0; i < projectsSeedData.length; i++) {
    const proj = projectsSeedData[i];
    const ptData = projectsPt[proj.slug] || {
      title: proj.title,
      tagline: proj.tagline,
      shortChallenge: proj.shortChallenge,
      shortSolution: proj.shortSolution,
      challenge: proj.challenge,
      solution: proj.solution,
      features: proj.features,
    };

    // Upload project images
    const folder = projectFolderMap[proj.slug];
    const projectMediaIds: number[] = [];
    if (folder && fs.existsSync(path.resolve(rootDir, folder))) {
      const files = fs
        .readdirSync(path.resolve(rootDir, folder))
        .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
        .sort();
      for (const file of files) {
        const mediaId = await getOrUploadMedia(
          path.join(folder, file),
          `${proj.title} screenshot - ${file}`,
          'Project',
        );
        if (mediaId) projectMediaIds.push(mediaId);
      }
    }

    const thumbnailId = projectMediaIds.length > 0 ? projectMediaIds[0] : undefined;

    // Check if project exists
    const existing = await payload.find({
      collection: 'projects',
      where: {
        slug: {
          equals: proj.slug,
        },
      },
      limit: 1,
    });

    if (existing.totalDocs === 0) {
      // Create with PT (default locale)
      const created = await payload.create({
        collection: 'projects',
        locale: 'pt',
        data: {
          title: ptData.title,
          slug: proj.slug,
          category: proj.category,
          status: proj.status as 'completed' | 'in-progress' | 'outdated',
          role:
            projectsPt[proj.slug]?.role ||
            (proj.category === 'Front-End'
              ? 'Engenheiro Front-End'
              : 'Desenvolvedor Full-Stack'),
          year: proj.year,
          tagline: ptData.tagline,
          shortChallenge: ptData.shortChallenge,
          shortSolution: ptData.shortSolution,
          challenge: ptData.challenge,
          solution: ptData.solution,
          features: ptData.features.map((f: string) => ({ feature: f })),
          tags: proj.tags.map((t: string) => ({ tag: t })),
          githubUrl: (proj as { github?: string }).github || '',
          liveUrl: proj.live || '',
          featured: proj.featured || false,
          order: i,
          thumbnail: thumbnailId,
          images: projectMediaIds,
        },
      });

      // Update with EN locale
      await payload.update({
        collection: 'projects',
        id: created.id,
        locale: 'en',
        data: {
          title: proj.title,
          tagline: proj.tagline,
          shortChallenge: proj.shortChallenge,
          shortSolution: proj.shortSolution,
          challenge: proj.challenge,
          solution: proj.solution,
          role: proj.role,
          features: proj.features.map((f: string) => ({ feature: f })),
        },
      });

      console.log(`  ✨ Created project: ${proj.title} (Slug: ${proj.slug})`);
    } else {
      console.log(`  ℹ️ Project already exists: ${proj.slug}`);
    }
  }

  // 5. Seed Experiences (Timeline)
  console.log('\n💼 Seeding experiences / timeline...');
  for (let i = 0; i < timelineData.length; i++) {
    const item = timelineData[i];
    const ptTrans = timelineTranslationsPt[i] || {
      title: item.title,
      description: item.description,
    };
    const typedItem = item as { company?: string; institution?: string };
    const institutionOrCompany = typedItem.company || typedItem.institution || '';

    // Check if exists
    const existing = await payload.find({
      collection: 'experiences',
      where: {
        and: [
          {
            institutionOrCompany: {
              equals: institutionOrCompany,
            },
          },
          {
            period: {
              equals: item.period,
            },
          },
        ],
      },
      limit: 1,
    });

    if (existing.totalDocs === 0) {
      // Create with PT (default locale)
      const created = await payload.create({
        collection: 'experiences',
        locale: 'pt',
        data: {
          type: item.type as 'work' | 'education',
          title: ptTrans.title || item.title,
          institutionOrCompany,
          period: item.period,
          description: ptTrans.description,
          technologies: item.technologies.map((t: string) => ({ name: t })),
          order: i,
        },
      });

      // Update with EN locale
      await payload.update({
        collection: 'experiences',
        id: created.id,
        locale: 'en',
        data: {
          title: item.title,
          description: item.description,
        },
      });

      console.log(`  ✨ Created experience: ${item.title} (${institutionOrCompany})`);
    } else {
      console.log(`  ℹ️ Experience already exists: ${item.title}`);
    }
  }

  console.log('\n🎉 Seed finished successfully!\n');
  process.exit(0);
}

seed().catch((err) => {
  console.error('\n❌ Error during seed:', err);
  process.exit(1);
});
