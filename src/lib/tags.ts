import type { Locale } from './parity';

/** Every tag a post may use. The id goes in the frontmatter and in the URL; the label is what readers see. */
export const tags = {
  ai: { en: 'AI', 'pt-br': 'IA' },
  agents: { en: 'Agents', 'pt-br': 'Agentes' },
  architecture: { en: 'Architecture', 'pt-br': 'Arquitetura' },
  testing: { en: 'Testing', 'pt-br': 'Testes' },
  backend: { en: 'Backend', 'pt-br': 'Backend' },
  observability: { en: 'Observability', 'pt-br': 'Observabilidade' },
} as const satisfies Record<string, Record<Locale, string>>;

export type Tag = keyof typeof tags;
export const tagIds = Object.keys(tags) as [Tag, ...Tag[]];
