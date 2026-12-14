import Image from '@/components/ui/optimized-image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { services } from '@/data/services';
import { PageHeading, ContactButton, ContactSection } from '@/components/ui/elements';
import { PaintVisual } from '@/components/services/service-card';
import { pageMetadata } from '@/lib/metadata';
export const dynamicParams = false;
export function generateStaticParams() { return services.map(s => ({slug:s.slug})); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }) { const {slug} = await params; const s=services.find(s=>s.slug===slug); return s ? pageMetadata(`${s.title} في الرياض`, s.description, `/services/${s.slug}`) : {}; }
export default async function ServicePage({ params }: { params: Promise<{slug:string}> }) {
  const {slug} = await params; const s=services.find(s=>s.slug===slug); if(!s) notFound();
  return <><PageHeading eyebrow="خدماتنا" title={s.title} description={s.description}/><section className="container section section-first service-detail"><div className="service-detail-image">{s.image ? <Image src={s.image} alt={s.alt} fill priority fetchPriority="high" sizes="(max-width:760px) 100vw, 50vw"/> : <PaintVisual/>}<span className="image-label">{s.reference ? 'تصميم مرجعي' : s.image ? 'صورة موردة من العميل' : 'دراسة لونية توضيحية'}</span></div><div><span className="eyebrow">{s.short}</span><h2>تفاصيل تناسب مساحتك</h2><p>{s.intro}</p><h3>ما الذي نناقشه معك؟</h3><ul className="check-list">{s.items.map(i=><li key={i}><Check size={18} aria-hidden="true"/>{i}</li>)}</ul><p className="note">{s.note}</p><ContactButton>اطلب مناقشة هذه الخدمة</ContactButton></div></section><section className="container related-section"><h2>تفاصيل تكمّل مشروعك</h2><div className="related-links">{services.filter(i=>i.slug!==slug).map(i=><Link prefetch={false} href={`/services/${i.slug}`} key={i.slug}>{i.title}</Link>)}</div></section><ContactSection/></>;
}
