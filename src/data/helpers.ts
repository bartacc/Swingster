// Shared URL helpers for the catalog batch files.

export const JS = (slug: string) => `https://www.jazzstandards.com/compositions-0/${slug}.htm`;
export const CJS = (slug: string) => `https://www.classicjazzstandards.com/songs/${slug}/`;
export const WIKI = (page: string) => `https://en.wikipedia.org/wiki/${page}`;

export const js = (slug: string) => ({ label: 'JazzStandards.com', url: JS(slug) });
export const cjs = (slug: string) => ({ label: 'ClassicJazzStandards.com (recording dates)', url: CJS(slug) });
export const wiki = (page: string, label = 'Wikipedia') => ({ label, url: WIKI(page) });
