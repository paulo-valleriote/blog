import { getCollection } from 'astro:content';
import { assertParity, type Locale } from './parity';

/** Published posts of one language, newest first. Drafts show only in `npm run dev`. */
export async function getPosts(locale: Locale) {
  const all = await getCollection('posts');
  assertParity(all);
  return all
    .filter((p) => p.id.startsWith(`${locale}/`) && (import.meta.env.DEV || !p.data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Reading time at about 220 words a minute, never under one. */
export const minutesOf = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

export const slugOf = (id: string) => id.split('/')[1]!;
