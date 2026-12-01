import { revalidatePath } from 'next/cache';

export const getServerURL = () =>
  process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000';

export const safeRevalidate = (path = '/', type: 'layout' | 'page' = 'layout') => {
  try {
    revalidatePath(path, type);
  } catch {
    // Outside a Next.js request (e.g. `yarn seed`) there is no cache to revalidate.
  }
};
