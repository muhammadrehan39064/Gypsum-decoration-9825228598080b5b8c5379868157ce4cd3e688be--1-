import type { Metadata, Viewport } from 'next';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { MessageCircle } from 'lucide-react';
import { site } from '@/data/site';
import { businessSchema } from '@/lib/structured-data';
import { socialMetadata } from '@/lib/seo';
import '@/app/globals.css';
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };
const description = 'Gypsum board decor, ceilings, walls, and painting for homes and villas in Riyadh. Get in touch to discuss your project.';
export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: site.nameEn, template: `%s | ${site.nameEn}` },
  description,
  robots: { index: true, follow: true },
  ...socialMetadata(site.nameEn, description, 'en'),
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const business = businessSchema('en');
  return <html lang="en" dir="ltr"><body><a href="#main" className="skip-link">Skip to content</a><Header locale="en"/><main id="main" tabIndex={-1}>{children}<a href={site.whatsapp} className="floating-contact" aria-label="Contact us on WhatsApp"><MessageCircle size={25} aria-hidden="true"/></a></main><Footer locale="en"/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }}/></body></html>;
}
