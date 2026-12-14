import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { localePath, type Locale } from '@/lib/locale';
import { site } from '@/data/site';
export function ContactButton({ children = 'ناقش فكرتك معنا', className = '' }: { children?: React.ReactNode; className?: string }) {
  return <a className={`button ${className}`.trim()} href={site.whatsapp}><MessageCircle size={19} aria-hidden="true" />{children}</a>;
}
export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
export function PageHeading({ title, eyebrow, description, locale = 'ar' }: { title: string; eyebrow: string; description: string; locale?: Locale }) {
  return <section className="page-heading container"><nav className="breadcrumb" aria-label={locale === "en" ? "Breadcrumb" : "مسار الصفحة"}><Link prefetch={false} href={localePath(locale, "/")}>{locale === "en" ? "Home" : "الرئيسية"}</Link><span>/</span><span>{eyebrow}</span></nav><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></section>;
}
export function ContactSection({ locale = 'ar' }: { locale?: Locale }) {
  if (locale === 'en') return <section className="contact-banner"><div className="container contact-banner-inner"><div><span className="eyebrow">Every home has a story</span><h2>Let your space tell yours.</h2><p>Share your ideas and photos of the space. Let us discuss the details.</p></div><ContactButton>Talk to us on WhatsApp</ContactButton></div></section>;
  return <section className="contact-banner"><div className="container contact-banner-inner"><div><span className="eyebrow">لكل منزل حكاية</span><h2>لنبدأ حكاية مساحتك.</h2><p>شاركنا فكرتك وصور المكان، ولنناقش التفاصيل معًا.</p></div><ContactButton>تواصل معنا عبر واتساب</ContactButton></div></section>;
}
