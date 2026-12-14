import Link from 'next/link';
export default function NotFound(){return <section className="container empty-state"><span className="eyebrow">Page not found</span><h1>Let us get you back home.</h1><p>The link may have changed, or the page address may be incorrect.</p><Link prefetch={false} className="button" href="/en">Return home</Link></section>;}
