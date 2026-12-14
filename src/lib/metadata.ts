import type { Metadata } from 'next';
import { site } from '@/data/site';
import type { Locale } from './locale';
import { localizedPublicPath, socialMetadata } from './seo';

export function pageMetadata(title: string, description: string, path: string, locale: Locale = 'ar'): Metadata {
  const name = locale === 'en' ? site.nameEn : site.name;
  const fullTitle = title.includes(name) ? title : `${title} | ${name}`;
  return {
    title: { absolute: fullTitle },
    description,
    ...(site.url ? {
      alternates: {
        canonical: `${site.url}${localizedPublicPath(locale, path)}`,
        languages: {
          'ar-SA': `${site.url}${localizedPublicPath('ar', path)}`,
          en: `${site.url}${localizedPublicPath('en', path)}`,
          'x-default': `${site.url}${localizedPublicPath('ar', path)}`,
        },
      },
    } : {}),
    ...socialMetadata(fullTitle, description, locale, path),
  };
}
