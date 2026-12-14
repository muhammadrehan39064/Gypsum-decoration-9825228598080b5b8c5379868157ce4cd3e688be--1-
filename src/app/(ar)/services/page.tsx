import { services } from '@/data/services';
import ServiceCard from '@/components/services/service-card';
import { PageHeading, ContactSection } from '@/components/ui/elements';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('خدمات الديكور والدهانات في الرياض', 'استكشف خدمات الجبس بورد والدهانات وديكورات المنازل والفلل وتصميم الأسقف والجدران في الرياض.', '/services');
export default function ServicesPage() { return <><PageHeading eyebrow="خدماتنا" title="من السقف إلى آخر تفصيلة." description="اختر ما تحتاجه مساحتك. نناقش معك كل خدمة ضمن تصور يجمع الجمال والاستخدام العملي."/><section className="container section section-first"><div className="services-grid">{services.map(s => <ServiceCard heading="h2" key={s.slug} service={s}/>)}</div></section><ContactSection/></>; }
