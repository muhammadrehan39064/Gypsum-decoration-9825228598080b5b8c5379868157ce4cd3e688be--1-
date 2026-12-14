'use client';
export default function ErrorPage({ reset }: { reset: () => void }) { return <section className="container empty-state" role="alert"><h1>تعذّر عرض الصفحة الآن.</h1><p>يرجى إعادة المحاولة.</p><button type="button" className="button" onClick={reset}>حاول مجددًا</button></section>; }
