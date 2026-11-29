export const locales = ['en', 'pt-br'] as const;
export type Locale = (typeof locales)[number];

type Entry = { id: string; data: { date: Date; type: string; draft: boolean; tags: string[] } };

/** Throws unless every post exists in every locale with matching date, type, tags and draft flag. */
export function assertParity(entries: Entry[]): void {
  const bySlug = new Map<string, Map<string, Entry>>();
  for (const entry of entries) {
    const [locale, slug] = entry.id.split('/') as [string, string];
    if (!bySlug.has(slug)) bySlug.set(slug, new Map());
    bySlug.get(slug)!.set(locale, entry);
  }
  const problems: string[] = [];
  for (const [slug, versions] of bySlug) {
    const missing = locales.filter((l) => !versions.has(l));
    if (missing.length) {
      problems.push(`"${slug}" is missing: ${missing.map((l) => `src/content/posts/${l}/${slug}.md`).join(', ')}`);
      continue;
    }
    const keys = locales.map((l) => {
      const { date, type, draft, tags } = versions.get(l)!.data;
      return `${date.toISOString()} ${type} ${draft} ${[...tags].sort()}`;
    });
    if (new Set(keys).size > 1) problems.push(`"${slug}" has different date, type, tags or draft between languages`);
  }
  if (problems.length) throw new Error(`Bilingual check failed:\n${problems.join('\n')}`);
}
