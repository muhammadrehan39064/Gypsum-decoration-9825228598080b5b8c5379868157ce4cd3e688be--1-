import './globals.css';
import Link from 'next/link';
export const metadata = { title: '404 | Riyadh Gypsum Decor' };
// This document bypasses the root layouts. Keep it free of next/font imports so
// normal pages (including English routes) do not preload the Arabic face, and
// fall back to locally installed Arabic system fonts here.
export default function GlobalNotFound() {
  return <html lang="ar" dir="rtl"><body><main className="container empty-state"><span className="eyebrow">404</span><h1>الصفحة غير موجودة</h1><p>قد يكون الرابط تغير أو أن عنوان الصفحة غير صحيح.</p><p lang="en" dir="ltr">This page could not be found. Please check the address or return home.</p><div className="hero-actions"><Link prefetch={false} className="button" href="/">العودة إلى الرئيسية</Link><Link prefetch={false} className="button button-outline" href="/en" lang="en">English home</Link></div></main></body></html>;
}
