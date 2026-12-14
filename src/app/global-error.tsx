'use client';
import Link from 'next/link';
import './globals.css';

export default function GlobalError({ reset }: { reset: () => void }) {
  return <html lang="ar" dir="rtl"><body><main className="container empty-state" role="alert"><span className="eyebrow">خطأ غير متوقع</span><h1>تعذّر عرض الموقع الآن.</h1><p>حدث خطأ غير متوقع. يمكنك إعادة المحاولة أو العودة إلى الصفحة الرئيسية.</p><p lang="en" dir="ltr">Something went wrong. Please try again or return to the home page.</p><div className="hero-actions"><button type="button" className="button" onClick={reset}>إعادة المحاولة</button><Link className="button button-outline" href="/">العودة إلى الرئيسية</Link></div></main></body></html>;
}
