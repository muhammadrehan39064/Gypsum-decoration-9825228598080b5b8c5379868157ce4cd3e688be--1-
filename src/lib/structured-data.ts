import { location, site, socialLinks } from '@/data/site';
import type { Locale } from './locale';
import { googleMapsUrl } from './location';
import { OG_IMAGE_PATH, absoluteUrl } from './seo';

export function businessSchema(locale: Locale) {
  const en = locale === 'en';
  const image = absoluteUrl(OG_IMAGE_PATH);
  const profiles = [socialLinks.facebook, socialLinks.instagram, socialLinks.pinterest]
    .filter((profile): profile is string => Boolean(profile));
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: en ? site.nameEn : site.name,
    telephone: site.phone,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: en ? site.addressEn : site.address,
      addressLocality: en ? 'Riyadh' : 'الرياض',
      addressCountry: 'SA',
    },
    areaServed: en ? 'Riyadh' : 'الرياض',
    hasMap: googleMapsUrl(locale),
    ...(location.coordinates ? {
      geo: {
        '@type': 'GeoCoordinates',
        latitude: location.coordinates.latitude,
        longitude: location.coordinates.longitude,
      },
    } : {}),
    ...(profiles.length ? { sameAs: profiles } : {}),
    ...(site.url ? { url: site.url, '@id': `${site.url}/#localbusiness` } : {}),
    ...(image ? { image } : {}),
  };
}
