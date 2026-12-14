import { MessagesSquare, Ruler, PencilRuler, Hammer } from 'lucide-react';
import { SectionHeading } from '@/components/ui/elements';
const steps = [
  { icon: MessagesSquare, title: 'نسمع فكرتك', text: 'نتعرف على ذوقك واحتياجات المكان والميزانية المتاحة.' },
  { icon: Ruler, title: 'ندرس المساحة', text: 'نراجع الأبعاد وحالة الموقع ونرتب المعاينة عند الحاجة.' },
  { icon: PencilRuler, title: 'نتفق على التفاصيل', text: 'نحدد التصميم والخامات ونطاق العمل والجدول المقترح.' },
  { icon: Hammer, title: 'ننفّذ ونتابع', text: 'نتابع مراحل التنفيذ والتشطيب وفق التفاصيل المتفق عليها.' },
];
export default function Process({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const en = locale === 'en';
  const copy = [
    ['We listen to your idea', 'We get to know your style, the needs of the space, and the available budget.'],
    ['We assess the space', 'We review the dimensions and site condition, and arrange a visit when needed.'],
    ['We agree on the details', 'We define the design, materials, scope, and proposed schedule.'],
    ['We install and follow through', 'We follow the installation and finishing stages according to the agreed details.'],
  ];
  const items = en ? steps.map((step,index) => ({ ...step, title:copy[index][0], text:copy[index][1] })) : steps;
  return <section className="section process-section"><div className="container"><SectionHeading eyebrow={en ? "A clear journey from the start" : "رحلة واضحة من البداية"} title={en ? "Simple steps. Thoughtful details." : "خطوات بسيطة. تفاصيل مدروسة."}/><div className="process-grid">{items.map(s => <article key={s.title}><s.icon size={30} strokeWidth={1.3} aria-hidden="true"/><h3>{s.title}</h3><p>{s.text}</p></article>)}</div></div></section>;
}
