import type { MetadataRoute } from 'next';
import { site, navigation } from '@/data/site';
import { localizedPublicPath } from '@/lib/seo';
import { services } from '@/data/services';

// Required for `output: "export"`; also valid for the Node.js build.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return [...navigation.map(n => n.href), ...services.map(s => `/services/${s.slug}`)].flatMap(path => (['ar', 'en'] as const).map(locale => ({
    url: `${site.url}${localizedPublicPath(locale, path)}`,
    changeFrequency: 'monthly' as const,
    priority: path === '/' ? 1 : 0.8,
    alternates: {
      languages: {
        'ar-SA': `${site.url}${localizedPublicPath('ar', path)}`,
        en: `${site.url}${localizedPublicPath('en', path)}`,
        'x-default': `${site.url}${localizedPublicPath('ar', path)}`,
      },
    },
  })));
}
