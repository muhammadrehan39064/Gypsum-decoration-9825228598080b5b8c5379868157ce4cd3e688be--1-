import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found | Riyadh Gypsum Decor',
  description: 'The page you requested could not be found. Return to the Riyadh Gypsum Decor home page.',
  robots: { index: false, follow: false },
};

export default function EnglishNotFoundPage() {
  return <section className="container empty-state"><span className="eyebrow">Page not found</span><h1>Let us get you back home.</h1><p>The link may have changed, or the page address may be incorrect.</p><Link prefetch={false} className="button" href="/en">Return home</Link></section>;
}
