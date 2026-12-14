import { Clock3, Eye, MoreHorizontal, UserRound } from 'lucide-react';
import { SectionHeading } from '@/components/ui/elements';
import { testimonialSamples } from '@/data/testimonial-samples';
import TestimonialMotion from './testimonial-motion';
import type { Locale } from '@/lib/locale';

export default function Testimonials({ locale = 'ar' }: { locale?: Locale }) {
  const en = locale === 'en';
  function card(review: typeof testimonialSamples[number], index: number) {
    const id = `testimonial-sample-${index + 1}`;
    const quote = en ? review.quoteEn : review.quoteAr;
    const author = en ? `Sample customer ${index + 1}` : `عميل توضيحي ${index + 1}`;
    const shareText = `${en ? 'Illustrative testimonial, not a real customer review' : 'شهادة توضيحية وليست رأي عميل حقيقي'}: ${quote}`;
    return <figure className="testimonial-card" id={id} key={id} dir={en ? 'ltr' : 'rtl'}>
      <div className="testimonial-tags">
        <span className="testimonial-tag">{en ? 'Sample' : 'نموذج'} · {en ? review.en : review.ar}</span>
        <details className="testimonial-options" name="testimonial-options">
          <summary aria-label={en ? `Options for ${author}` : `خيارات ${author}`}><MoreHorizontal size={20} aria-hidden="true"/></summary>
          <div className="testimonial-menu">
            <a href={`#${id}`}>{en ? 'Link to this card' : 'رابط هذه البطاقة'}</a>
            <a href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}>{en ? 'Share sample' : 'مشاركة النموذج'}</a>
          </div>
        </details>
      </div>
      <blockquote><p>{quote}</p></blockquote>
      <figcaption>{author}<small>{en ? 'Illustrative review' : 'شهادة توضيحية'}</small></figcaption>
      <div className="testimonial-stats">
        <div className="testimonial-metrics">
          <span><Clock3 size={17} aria-hidden="true"/>{en ? 'Preview' : 'معاينة'}</span>
          <span title={en ? 'No view data is available' : 'لا تتوفر بيانات مشاهدة'}><Eye size={17} aria-hidden="true"/>{en ? 'Views' : 'المشاهدات'} <bdi>—</bdi></span>
        </div>
        <div className="testimonial-viewers" aria-hidden="true">{[0, 1, 2].map(person => <span key={person}><UserRound size={21}/></span>)}<span>—</span></div>
      </div>
    </figure>;
  }
  return <section className="section testimonial-section" aria-labelledby="testimonials-heading"><div className="container">
    <div id="testimonials-heading"><SectionHeading eyebrow={en ? 'Customer testimonials' : 'آراء العملاء'} title={en ? 'Every space has a story.' : 'لكل مساحة حكاية.'}/></div>
    <p className="testimonial-disclosure">{en ? 'Design preview: these 12 sample reviews are illustrative, not real customer endorsements. View counts are not available.' : 'معاينة للتصميم: هذه الشهادات الاثنتا عشرة أمثلة توضيحية وليست آراء عملاء حقيقية. لا تتوفر بيانات مشاهدة.'}</p>
    <TestimonialMotion locale={locale}>
      <div className="testimonial-viewport" dir="ltr" tabIndex={0} role="group" aria-label={en ? 'Customer testimonials' : 'آراء العملاء'}>
        {testimonialSamples.map(card)}
      </div>
    </TestimonialMotion>
  </div></section>;
}
