import type { Metadata } from 'next';
import { site } from '@/data/site';
import { localePath, type Locale } from './locale';

export const OG_IMAGE_PATH = '/images/og/riyadh-gypsum-decor.jpg';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_ALT: Record<Locale, string> = {
  ar: 'تصوّر مرجعي لمجلس في الرياض بإضاءة سقف جبس دافئة',
  en: 'Reference interior of a Riyadh majlis with warm gypsum ceiling lighting',
};

/**
 * The static export emits directory indexes and is referenced with a trailing
 * slash. The Node.js build keeps extensionless routes. Keeping this in one
 * place makes canonical URLs, hreflang and the sitemap match the served URL.
 */
export function localizedPublicPath(locale: Locale, path: string): string {
  const localized = localePath(locale, path);
  return process.env.STATIC_EXPORT === '1' && localized !== '/' ? `${localized}/` : localized;
}

/** Returns an absolute URL only when a verified site origin is configured. */
export function absoluteUrl(path: string): string | undefined {
  return site.url ? `${site.url}${path}` : undefined;
}

export function socialMetadata(title: string, description: string, locale: Locale, path = '/'): Pick<Metadata, 'openGraph' | 'twitter'> {
  const en = locale === 'en';
  const image = absoluteUrl(OG_IMAGE_PATH);
  const pageUrl = site.url ? `${site.url}${localizedPublicPath(locale, path)}` : undefined;
  return {
    openGraph: {
      title,
      description,
      siteName: en ? site.nameEn : site.name,
      locale: en ? 'en_SA' : 'ar_SA',
      alternateLocale: en ? 'ar_SA' : 'en_SA',
      type: 'website',
      ...(pageUrl ? { url: pageUrl } : {}),
      ...(image ? { images: [{ url: image, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT, alt: OG_IMAGE_ALT[locale] }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
