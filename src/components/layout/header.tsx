'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, Phone, Layers3 } from 'lucide-react';
import { localePath, type Locale } from '@/lib/locale';
import { navigation, site } from '@/data/site';
export default function Header({ locale = 'ar' }: { locale?: Locale }) {
  const en = locale === 'en';
  const labels = ['Home', 'About', 'Services', 'Gallery', 'Contact'];
  const links = navigation.map((item, i) => ({ href: localePath(locale, item.href), label: en ? labels[i] : item.label }));
  const path = usePathname();
  const switchPath = en ? (path.slice(3) || '/') : localePath('en', path);
  // The static export serves directory URLs with a trailing slash. Normalize
  // both sides so the active link (including the English home page) is correct
  // in both the Node.js and static deployments.
  const trimSlash = (value: string) => value.length > 1 ? value.replace(/\/+$/, '') : value;
  const home = trimSlash(localePath(locale, '/'));
  const current = (href: string) => {
    const target = trimSlash(href);
    const currentPath = trimSlash(path);
    if (target === home) return currentPath === home;
    return currentPath === target || currentPath.startsWith(`${target}/`);
  };
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container header-inner"><Link prefetch={false} href={localePath(locale, "/")} className="brand" onClick={() => setOpen(false)}><Layers3 size={38} strokeWidth={1.25} aria-hidden="true"/><span>{en ? "Gypsum Decor" : "ديكورات جبس بورد"}<small>{en ? "Riyadh · Thoughtful interiors" : "الرياض · تفاصيل تصنع الفرق"}</small></span></Link><nav className="desktop-nav" aria-label={en ? "Main navigation" : "التنقل الرئيسي"}>{links.map(n => <Link prefetch={false} key={n.href} href={n.href} aria-current={current(n.href) ? 'page' : undefined}>{n.label}</Link>)}</nav><a className="header-contact" aria-label={en ? "Call us" : "اتصل بنا"} href={site.tel}><Phone size={17} aria-hidden="true"/><span>{en ? "Call us" : "اتصل بنا"}</span></a><a className="language-toggle" href={switchPath} hrefLang={en ? "ar" : "en"} lang={en ? "ar" : "en"} aria-label={en ? "التبديل إلى العربية" : "Switch to English"}>{en ? "العربية" : "English"}</a><button type="button" className="menu-toggle" aria-label={en ? (open ? 'Close menu' : 'Open menu') : (open ? 'إغلاق القائمة' : 'فتح القائمة')} aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>{open && <nav id="mobile-navigation" className="mobile-nav" aria-label={en ? "Mobile navigation" : "التنقل على الجوال"}>{links.map(n => <Link prefetch={false} key={n.href} href={n.href} aria-current={current(n.href) ? 'page' : undefined} onClick={() => setOpen(false)}>{n.label}</Link>)}</nav>}</header>;
}
