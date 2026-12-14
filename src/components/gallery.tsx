'use client';
import { useState } from 'react';
import Image from 'next/image';
import { gallery } from '@/data/gallery';
export default function Gallery({ images = gallery, locale = 'ar' }: { images?: typeof gallery; locale?: 'ar' | 'en' }) {
  const [filter, setFilter] = useState('all');
  const filters = locale === 'en' ? [['all', 'All images'], ['installation', 'Installation & finishing'], ['reference', 'Reference concepts']] : [['all', 'جميع الصور'], ['installation', 'التركيب والتشطيب'], ['reference', 'تصاميم مرجعية']];
  return <><div className="filters" role="group" aria-label={locale === "en" ? "Filter images" : "تصفية الصور"}>{filters.map(([key, label]) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>)}</div><div className="gallery-grid">{images.filter(i => filter === 'all' || i.category === filter).map(i => <figure key={i.src}><div className="gallery-photo"><Image src={i.src} alt={i.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 950px) 50vw, 33vw"/></div><figcaption><span className="small-label">{i.label}</span><h2>{i.title}</h2></figcaption></figure>)}</div></>;
}
