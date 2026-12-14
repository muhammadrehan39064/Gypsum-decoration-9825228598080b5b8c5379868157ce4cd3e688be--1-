import Image from '@/components/ui/optimized-image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { englishServices as services } from '@/data/en';
import { PageHeading, ContactButton, ContactSection } from '@/components/ui/elements';
import { PaintVisual } from '@/components/services/service-card';
import { pageMetadata } from '@/lib/metadata';
export const dynamicParams = false;
export function generateStaticParams() { return services.map(s => ({slug:s.slug})); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) { const {slug} = await params; const s=services.find(s=>s.slug===slug); return s ? pageMetadata(`${s.title} in Riyadh`, s.description, `/services/${s.slug}`, 'en') : {}; }
export default async function ServicePage({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params; const s=services.find(s=>s.slug===slug); if(!s) notFound();
  return <><PageHeading locale="en" eyebrow="Services" title={s.title} description={s.description}/><section className="container section section-first service-detail"><div className="service-detail-image">{s.image ? <Image src={s.image} alt={s.alt} fill priority fetchPriority="high" sizes="(max-width:760px) 100vw, 50vw"/> : <PaintVisual locale="en"/>}<span className="image-label">{s.reference ? 'Reference concept' : s.image ? 'Supplied photo' : 'Illustrative colour study'}</span></div><div><span className="eyebrow">{s.short}</span><h2>Details that suit your space</h2><p>{s.intro}</p><h3>What do we discuss with you?</h3><ul className="check-list">{s.items.map(i=><li key={i}><Check size={18} aria-hidden="true"/>{i}</li>)}</ul><p className="note">{s.note}</p><ContactButton>Discuss this service</ContactButton></div></section><section className="container related-section"><h2>Complete your project</h2><div className="related-links">{services.filter(i=>i.slug!==slug).map(i=><Link prefetch={false} href={`/en/services/${i.slug}`} key={i.slug}>{i.title}</Link>)}</div></section><ContactSection locale="en"/></>;
}
