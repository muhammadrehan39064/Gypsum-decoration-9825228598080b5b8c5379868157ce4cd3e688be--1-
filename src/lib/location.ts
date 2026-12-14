import { location } from '@/data/site';
import type { Locale } from './locale';

export function mapQuery(locale: Locale) {
  if (location.coordinates) {
    return `${location.coordinates.latitude},${location.coordinates.longitude}`;
  }
  return locale === 'en' ? location.mapQueryEn : location.mapQuery;
}

export function googleMapsEmbedUrl(locale: Locale) {
  if (location.embedUrl) return location.embedUrl;
  const query = mapQuery(locale);
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&hl=${locale}&z=16&output=embed`;
}

export function googleMapsUrl(locale: Locale) {
  if (location.googleMapsUrl) return location.googleMapsUrl;
  const params = new URLSearchParams({ api: '1', query: mapQuery(locale) });
  if (location.placeId) params.set('query_place_id', location.placeId);
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

export function googleMapsDirectionsUrl(locale: Locale) {
  if (location.directionsUrl) return location.directionsUrl;
  const params = new URLSearchParams({ api: '1', destination: mapQuery(locale) });
  if (location.placeId) params.set('destination_place_id', location.placeId);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
