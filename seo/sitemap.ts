import { footerLinkGroups } from '@/metadata/site.config';

// Public routes, taken from the footer link map so the two never drift apart.
// /admin is intentionally excluded (it isn't in the footer).
export const routes = footerLinkGroups.flatMap((group) => group.links.map((l) => l.href));

export function generateSitemapEntries(baseUrl: string) {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
  }));
}
