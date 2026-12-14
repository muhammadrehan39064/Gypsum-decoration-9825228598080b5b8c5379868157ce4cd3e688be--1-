import Image from '@/components/ui/optimized-image';
import HeroImage from '@/components/home/hero-image';
import Testimonials from '@/components/home/testimonials';
import CoverageBanner from '@/components/home/coverage-banner';
import Link from 'next/link';
import { Check, MapPin, Layers3, Lightbulb, Palette } from 'lucide-react';
import { ContactButton, ContactSection, SectionHeading } from '@/components/ui/elements';
import ServiceCard from '@/components/services/service-card';
import Process from '@/components/home/process';
import { services, faqs } from '@/data/services';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('ديكورات جبس بورد الرياض | أسقف وجدران ودهانات', 'ديكورات داخلية في الرياض تجمع بين الجبس بورد والأسقف والإضاءة والدهانات. استكشف الخدمات وصور التركيب والتصاميم المرجعية وتواصل لمناقشة مشروعك.', '/');
export default function Home() {
  return <>
    <section className="hero container"><div className="hero-copy"><span className="eyebrow location"><MapPin size={16} aria-hidden="true"/>للمجالس والفلل في الرياض</span><h1>مساحات بذوقك،<br/>بتفاصيل <em>تليق بك.</em></h1><p>ديكورات جبس بورد، أسقف ودهانات للمجالس والفلل.<br/>ننسّق الضوء والخامات والألوان، لنمنح كل مساحة<br className="desktop-break"/> حضورها الخاص.</p><div className="hero-actions"><ContactButton>ناقش مشروعك معنا</ContactButton><Link prefetch={false} className="button button-outline" href="/gallery">اكتشف التصاميم</Link></div><div className="hero-note"><span className="fine-line"/>من الفكرة الأولى إلى اللمسة الأخيرة</div></div><div className="hero-art"><HeroImage alt="مجلس معاصر بكسوة خشبية وحجر طبيعي وإضاءة مخفية في سقف جبس بورد"/><div className="hero-caption"><span>جمال هادئ. أثر يدوم.</span><small>الأسقف · الإضاءة · التفاصيل</small></div></div></section>
    <div className="expertise-strip"><div className="container"><span><Layers3 size={21}/>جبس بورد بتفاصيل متوازنة</span><span><Lightbulb size={21}/>أسقف تتناغم مع الإضاءة</span><span><Palette size={21}/>ألوان تكمّل المكان</span></div></div>
    <section className="section container"><div className="section-top"><SectionHeading eyebrow="ما نقدمه لمساحتك" title="كل تفصيلة، في مكانها." text="خدمات متكاملة للمنزل، تجمع بين الفكرة وجمال التنفيذ."/><Link prefetch={false} href="/services" className="text-link">تعرّف على جميع خدماتنا</Link></div><div className="services-grid">{services.slice(0,3).map(s => <ServiceCard key={s.slug} service={s}/>)}</div></section>
    <section className="section story-section"><div className="container story-grid"><div className="story-image"><Image src="/images/gallery/recessed-ceiling-layout.webp" alt="صورة تركيب موردة لسقف جبس بورد مع فتحات إنارة خطية قبل التشطيب" fill sizes="(max-width:760px) 100vw, 45vw"/><span className="image-label">من مراحل التركيب · صورة موردة</span></div><div className="story-copy"><SectionHeading eyebrow="وراء كل مساحة جميلة" title="الجمال يبدأ بتفاصيل لا تراها." text="قبل اللون والإضاءة، تأتي دراسة المكان وتجهيز السطح. نناقش معك الخيارات ونربط التفاصيل ببعضها، حتى يكون لكل قرار مكانه في التصميم."/><ul className="check-list">{['تصور يناسب أبعاد المكان واستخدامه', 'تنسيق الأسقف والجدران والإضاءة', 'نطاق عمل واضح قبل بدء التنفيذ'].map(t => <li key={t}><Check size={18} aria-hidden="true"/>{t}</li>)}</ul><Link prefetch={false} href="/about" className="text-link">تعرّف علينا عن قرب</Link></div></div></section>
    <Process/>
    <section className="section container"><div className="section-top"><SectionHeading eyebrow="من الصور إلى الأفكار" title="تفاصيل تستحق نظرة أقرب." text="لقطات من التركيب، وأفكار مرجعية تساعدك على تخيّل مساحتك."/><Link prefetch={false} href="/gallery" className="text-link">شاهد معرض الصور</Link></div><div className="home-gallery">{[{src:'/images/gallery/minimal-living-reference.webp',alt:'تصميم مرجعي لغرفة معيشة حيادية',label:'بساطة دافئة',type:'تصميم مرجعي'},{src:'/images/gallery/corridor-lighting.webp',alt:'إنارة خطية في سقف ممر',label:'خطوط من الضوء',type:'صورة تشطيب موردة'},{src:'/images/services/arched-wall-niche.webp',alt:'تجويف جداري مقوس قبل التشطيب',label:'تفاصيل الجدران',type:'صورة تركيب موردة'}].map(i => <Link prefetch={false} href="/gallery" key={i.src}><figure><div><Image src={i.src} alt={i.alt} fill sizes="(max-width:600px) 100vw, 33vw"/></div><figcaption><h3>{i.label}</h3><span>{i.type}</span></figcaption></figure></Link>)}</div></section>
    <CoverageBanner/>
    <Testimonials/>
    <section className="section faq-section"><div className="container faq-grid"><SectionHeading eyebrow="قبل أن نبدأ" title="أسئلة في بالك؟" text="إجابات تساعدك على اتخاذ الخطوة الأولى بثقة."/><div className="faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    <ContactSection/>
  </>;
}
