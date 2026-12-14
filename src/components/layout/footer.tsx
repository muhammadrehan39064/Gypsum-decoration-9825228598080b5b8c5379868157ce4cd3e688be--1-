import Link from 'next/link';
import { Layers3, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import SocialLinks from '@/components/contact/social-links';
import { navigation, site } from '@/data/site';
import { englishServices, englishName, englishAddress } from '@/data/en';
import { localePath, type Locale } from '@/lib/locale';
import { services } from '@/data/services';
export default function Footer({ locale = 'ar' }: { locale?: Locale }) {
  const en = locale === 'en';
  const labels = ['Home', 'About', 'Services', 'Gallery', 'Contact'];
  const items = en ? englishServices : services;
  return <footer className="site-footer"><div className="container footer-grid"><div><Link prefetch={false} className="brand" href={localePath(locale, "/")}><Layers3 size={35} strokeWidth={1.2} aria-hidden="true"/><span>{en ? "Gypsum Decor" : "ديكورات جبس بورد"}<small>{en ? "Riyadh · Thoughtful interiors" : "الرياض · تفاصيل تصنع الفرق"}</small></span></Link><p>{en ? "Ceilings, walls, and colours in harmony." : "أسقف، جدران وألوان تتكامل."}<br/>{en ? "We help turn your ideas into a space that feels like you." : "نساعدك على تحويل فكرتك إلى مساحة تشبهك."}</p></div><div><h2>{en ? "Explore" : "اكتشف الموقع"}</h2>{navigation.slice(1).map((n, i) => <Link prefetch={false} key={n.href} href={localePath(locale, n.href)}>{en ? labels[i + 1] : n.label}</Link>)}</div><div><h2>{en ? "Services" : "خدماتنا"}</h2>{items.map(s => <Link prefetch={false} key={s.slug} href={localePath(locale, `/services/${s.slug}`)}>{s.title}</Link>)}</div><div className="footer-contact"><h2>{en ? "Tell us about your project" : "لنتحدث عن مشروعك"}</h2><a href={site.tel}><Phone size={16}/><bdi>{site.phone}</bdi></a><a href={`mailto:${site.email}`}><Mail size={16}/><bdi>{site.email}</bdi></a><p><MapPin size={16}/>{en ? englishAddress : site.address}</p><a href={site.whatsapp}><MessageCircle size={16}/>{en ? "Contact us on WhatsApp" : "تواصل عبر واتساب"}</a><div className="footer-social"><span>{en ? "Follow us" : "تابعنا"}</span><SocialLinks locale={locale}/></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {en ? englishName : site.name}. {en ? "All rights reserved." : "جميع الحقوق محفوظة."}</span><span>{en ? "Riyadh, Saudi Arabia" : "الرياض، المملكة العربية السعودية"}</span></div></footer>;
}
