import { englishServices as services } from '@/data/en';
import ServiceCard from '@/components/services/service-card';
import { PageHeading, ContactSection } from '@/components/ui/elements';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('Interior Decoration & Painting Services in Riyadh', 'Explore gypsum board, painting, home and villa interiors, ceiling design, and wall decoration in Riyadh.', '/services', 'en');
export default function ServicesPage() { return <><PageHeading locale="en" eyebrow="Services" title="From the ceiling to the final detail." description="Choose what your space needs. We discuss each service as part of a design that brings appearance and practical use together."/><section className="container section section-first"><div className="services-grid">{services.map(s => <ServiceCard locale="en" heading="h2" key={s.slug} service={s}/>)}</div></section><ContactSection locale="en"/></>; }
