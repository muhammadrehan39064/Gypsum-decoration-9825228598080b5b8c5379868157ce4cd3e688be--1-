export type Locale = 'ar' | 'en';
export function localePath(locale: Locale, path: string) {
  return locale === 'en' ? `/en${path === '/' ? '' : path}` : path;
}
