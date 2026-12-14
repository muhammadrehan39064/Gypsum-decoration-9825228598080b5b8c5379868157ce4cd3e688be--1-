'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Locale } from '@/lib/locale';
import './testimonial-motion.css';

export default function TestimonialMotion({ children, locale }: { children: ReactNode; locale: Locale }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const en = locale === 'en';

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const row = container.querySelector<HTMLElement>('.testimonial-viewport');
    if (!row) return;
    let direction = -1;
    // LTR scroll coordinates preserve the physical movement in both languages.
    row.scrollLeft = row.scrollWidth - row.clientWidth;
    let inView = false;
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; });
    observer.observe(container);
    const timer = window.setInterval(() => {
      if (!inView || document.hidden || container.dataset.paused === 'true') return;
      const hovering = window.matchMedia('(hover: hover)').matches && row.matches(':hover');
      if (hovering || row.contains(document.activeElement)) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const maximum = row.scrollWidth - row.clientWidth;
      if (maximum <= 0) return;
      const card = row.querySelector<HTMLElement>('.testimonial-card');
      if (!card) return;
      const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap);
      const current = row.scrollLeft;
      if (current <= 1) direction = 1;
      else if (current >= maximum - 1) direction = -1;
      row.scrollTo({ left: Math.max(0, Math.min(maximum, current + direction * step)), behavior: reduce ? 'auto' : 'smooth' });
    }, 4000);
    return () => { window.clearInterval(timer); observer.disconnect(); };
  }, []);

  return <div ref={root} className="testimonial-motion" data-paused={paused}>
    <div className="testimonial-toolbar"><button type="button" className="testimonial-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>
      {paused ? <Play size={16} aria-hidden="true"/> : <Pause size={16} aria-hidden="true"/>}
      {en ? (paused ? 'Resume movement' : 'Pause movement') : (paused ? 'استئناف الحركة' : 'إيقاف الحركة')}
    </button></div>
    {children}
  </div>;
}
