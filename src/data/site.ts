function verifiedSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return undefined;
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error('NEXT_PUBLIC_SITE_URL must be an absolute origin, for example https://www.example.com');
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('NEXT_PUBLIC_SITE_URL must use http or https');
  }
  if (parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error('NEXT_PUBLIC_SITE_URL must be an origin only, without a path, query, or hash');
  }
  return parsed.origin;
}

export const site = {
  name: 'ديكورات جبس بورد الرياض',
  nameEn: 'Riyadh Gypsum Decor',
  phone: '00966580525782',
  tel: 'tel:+966580525782',
  whatsapp: 'https://wa.me/966580525782',
  email: 'rashidanwarali66@gmail.com',
  address: 'شارع أمام احمد بن حنبل، الرياض',
  addressEn: 'Imam Ahmad ibn Hanbal Street, Riyadh',
  url: verifiedSiteUrl(),
};

export type OpeningHoursEntry = {
  daysAr: string;
  daysEn: string;
  hoursAr: string;
  hoursEn: string;
};

/**
 * Location data used by the contact page map and directions links.
 *
 * The street address already published in `site` is a safe fallback for the
 * map query. Add coordinates, a Google Maps place ID, or official Google Maps
 * URLs only after the business owner confirms them. Any value left as `null`
 * is omitted from the generated links instead of being invented.
 *
 * Opening hours are intentionally empty until verified. Add entries in this
 * shape to display them on the contact page:
 * { daysAr: 'السبت - الخميس', daysEn: 'Saturday - Thursday',
 *   hoursAr: '9:00 ص - 9:00 م', hoursEn: '9:00 AM - 9:00 PM' }
 */
export const location = {
  coordinates: null as { latitude: number; longitude: number } | null,
  placeId: null as string | null,
  googleMapsUrl: null as string | null,
  directionsUrl: null as string | null,
  embedUrl: null as string | null,
  mapQuery: site.address,
  mapQueryEn: site.addressEn,
  openingHours: [] as OpeningHoursEntry[],
};

/**
 * Official social profiles only. Leave a network as `null` to hide its icon
 * until the real profile URL is confirmed. WhatsApp always uses `site.whatsapp`.
 */
export const socialLinks = {
  facebook: null as string | null,
  instagram: null as string | null,
  pinterest: null as string | null,
};

export type CoverageCountry = {
  code: string;
  nameAr: string;
  nameEn: string;
};

/**
 * International coverage shown above the testimonials.
 *
 * The list below is the proposed coverage supplied for this design and has not
 * yet been independently verified from the existing site content. Confirm it
 * with the business owner before launch, then set `confirmed` to `true`.
 * Country names and the banner copy stay editable from this single object.
 */
export const coverage = {
  confirmed: false,
  headingAr: 'نخدم عملاءنا في جميع أنحاء الشرق الأوسط',
  headingEn: 'Serving Customers Across the Middle East',
  subheadingAr: 'جودة استثنائية. ثقة عبر الحدود.',
  subheadingEn: 'Exceptional Quality. Trusted Across Borders.',
  countries: [
    { code: 'sa', nameAr: 'المملكة العربية السعودية', nameEn: 'Saudi Arabia' },
    { code: 'ae', nameAr: 'الإمارات العربية المتحدة (دبي)', nameEn: 'United Arab Emirates (Dubai)' },
    { code: 'qa', nameAr: 'قطر', nameEn: 'Qatar' },
    { code: 'kw', nameAr: 'الكويت', nameEn: 'Kuwait' },
  ] as CoverageCountry[],
};
export const navigation = [
  { href: '/', label: 'الرئيسية' },
  { href: '/about', label: 'من نحن' },
  { href: '/services', label: 'خدماتنا' },
  { href: '/gallery', label: 'معرض الصور' },
  { href: '/contact', label: 'تواصل معنا' },
];
