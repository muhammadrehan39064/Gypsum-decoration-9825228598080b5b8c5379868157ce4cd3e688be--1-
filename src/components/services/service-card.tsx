import Image from '@/components/ui/optimized-image';
import Link from 'next/link';
import { localePath, type Locale } from '@/lib/locale';
import { services } from '@/data/services';
export function PaintVisual({ locale = 'ar' }: { locale?: Locale }) {
  return <div className="paint-visual" role="img" aria-label={locale === "en" ? "Illustrative colour study in warm white, bronze, and charcoal" : "دراسة لونية توضيحية بدرجات الأبيض الدافئ والبرونزي والفحمي"}><span/><span/><span/><small>{locale === "en" ? "Illustrative colour study" : "دراسة لونية توضيحية"}</small></div>;
}
export default function ServiceCard({ service, heading: Heading = 'h3', locale = 'ar' }: { service: typeof services[number]; heading?: 'h2' | 'h3'; locale?: Locale }) {
  return <Link prefetch={false} className="service-card" href={localePath(locale, `/services/${service.slug}`)}><div className="service-image">{service.image ? <Image src={service.image} alt={service.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 950px) 50vw, 33vw"/> : <PaintVisual locale={locale}/>}{service.reference && <span className="image-label">{locale === "en" ? "Reference concept" : "تصميم مرجعي"}</span>}</div><div className="service-card-copy"><span className="small-label">{service.short}</span><Heading>{service.title}</Heading><p>{service.description}</p><span className="text-link">{locale === "en" ? "Explore service" : "اكتشف الخدمة"}</span></div></Link>;
}
