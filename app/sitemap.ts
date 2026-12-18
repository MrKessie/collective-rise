import type { MetadataRoute } from 'next';
import { generateSitemapEntries } from '@/seo/sitemap';
import { siteConfig } from '@/metadata/site.config';

export default function sitemap(): MetadataRoute.Sitemap {
  return generateSitemapEntries(siteConfig.url);
}
