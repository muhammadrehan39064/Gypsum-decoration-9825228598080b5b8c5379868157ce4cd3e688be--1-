import Link from 'next/link';
export default function NotFound(){return <section className="container empty-state"><span className="eyebrow">الصفحة غير موجودة</span><h1>لنعد إلى مساحة مألوفة.</h1><p>قد يكون الرابط تغير أو أن عنوان الصفحة غير صحيح.</p><Link prefetch={false} className="button" href="/">العودة إلى الرئيسية</Link></section>;}
