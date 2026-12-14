import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

// Required for `output: "export"`; also valid for the Node.js build.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(site.url ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}

