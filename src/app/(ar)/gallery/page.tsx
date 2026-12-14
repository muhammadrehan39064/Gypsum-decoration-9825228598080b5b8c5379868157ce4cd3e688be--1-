import Gallery from '@/components/gallery';
import { PageHeading, ContactSection } from '@/components/ui/elements';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('معرض صور الجبس بورد والديكور', 'صور موردة لمراحل تركيب الجبس بورد والأسقف والجدران، مع تصاميم مرجعية مصنفة بوضوح للإلهام.', '/gallery');
export default function GalleryPage(){return <><PageHeading eyebrow="معرض الصور" title="لقطات من التفاصيل. مساحة للأفكار." description="صور موردة من العميل لمراحل التركيب والتشطيب، إلى جانب تصاميم مرجعية للإلهام. يوضح تصنيف كل صورة طبيعتها؛ ولا يثبت توفر الصورة وحده ملكية المشروع أو موقعه."/><section className="container section section-first"><Gallery/></section><ContactSection/></>;}
