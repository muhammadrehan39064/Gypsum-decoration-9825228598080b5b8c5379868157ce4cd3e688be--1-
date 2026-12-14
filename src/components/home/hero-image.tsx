import { getImageProps } from 'next/image';
import HeroSlideshow from './hero-slideshow';

export default function HeroImage({ alt, locale = 'ar' }: { alt: string; locale?: 'ar' | 'en' }) {
  const scenes = [
    ['luxury-majlis-reference-v2', alt],
    ['luxury-hero-stone-v3', locale === 'en' ? 'Ivory stone majlis with recessed ceiling lighting and cream seating' : 'مجلس بحجر عاجي وإضاءة مخفية وجلسات كريمية'],
    ['luxury-hero-walnut-v3', locale === 'en' ? 'Warm walnut family lounge with sculptural seating and indirect lighting' : 'صالة عائلية بكسوة الجوز وجلسات معاصرة وإضاءة هادئة'],
    ['luxury-hero-arches-v3', locale === 'en' ? 'Villa reception room with arched windows and a layered gypsum ceiling' : 'مجلس فيلا بنوافذ مقوسة وسقف جبس متعدد المستويات'],
  ];
  const slides = scenes.map(([file, description], index) => {
    const desktop = getImageProps({ src:`/images/hero/${file}.webp`, alt:description, fill:true, sizes:'100vw', priority:index === 0, fetchPriority:index === 0 ? 'high' : 'auto' }).props;
    const mobile = getImageProps({ src:`/images/hero/${file}-mobile.webp`, alt:description, fill:true, sizes:'100vw' }).props;
    return { desktop, mobile: { src:mobile.src, srcSet:mobile.srcSet, sizes:mobile.sizes } };
  });
  return <HeroSlideshow slides={slides} locale={locale}/>;
}
