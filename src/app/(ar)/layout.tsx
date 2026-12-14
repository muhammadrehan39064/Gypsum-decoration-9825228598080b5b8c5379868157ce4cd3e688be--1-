import type { Metadata, Viewport } from 'next';
import { preload } from 'react-dom';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { MessageCircle } from 'lucide-react';
import { site } from '@/data/site';
import { businessSchema } from '@/lib/structured-data';
import { socialMetadata } from '@/lib/seo';
import '@/app/globals.css';
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };
const description = 'خدمات ديكورات جبس بورد وأسقف وجدران ودهانات للمنازل والفلل في الرياض. تواصل لمناقشة مشروعك.';
export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: site.name, template: `%s | ${site.name}` },
  description,
  robots: { index: true, follow: true },
  ...socialMetadata(site.name, description, 'ar'),
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const business = businessSchema('ar');
  preload('/fonts/arabic-ui.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return <html lang="ar" dir="rtl"><body><a href="#main" className="skip-link">انتقل إلى المحتوى</a><Header/><main id="main" tabIndex={-1}>{children}<a href={site.whatsapp} className="floating-contact" aria-label="تواصل عبر واتساب"><MessageCircle size={25} aria-hidden="true"/></a></main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }}/></body></html>;
}
