'use client';

import { useEffect, useRef, useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

export type HeroSlide = {
  desktop: ImgHTMLAttributes<HTMLImageElement> & { src: string };
  mobile: { src: string; srcSet?: string; sizes?: string };
};
async function loadSlide(slide: HeroSlide) {
  const source = window.matchMedia('(max-width: 760px)').matches ? slide.mobile : slide.desktop;
  const image = new window.Image();
  image.sizes = source.sizes || '100vw';
  if (source.srcSet) image.srcset = source.srcSet;
  image.src = source.src;
  await image.decode();
}

export default function HeroSlideshow({ slides, locale }: { slides: HeroSlide[]; locale: 'ar' | 'en' }) {
  const [index, setIndex] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const request = useRef(0);
  const en = locale === 'en';

  async function select(next: number) {
    const selection = ++request.current;
    if (next === index) return;
    try { await loadSlide(slides[next]); } catch { return; }
    if (selection !== request.current) return;
    setPrevious(index);
    setIndex(next);
  }

  useEffect(() => {
    if (paused) return;
    let inView = true;
    let timer: ReturnType<typeof setInterval> | undefined;
    let active = true;
    const next = (index + 1) % slides.length;
    const advance = async () => {
      const selection = ++request.current;
      try { await loadSlide(slides[next]); } catch { return; }
      if (active && inView && !document.hidden && selection === request.current) {
        setPrevious(index);
        setIndex(next);
      }
    };
    const sync = () => {
      clearInterval(timer);
      if (inView && !document.hidden) timer = setInterval(advance, 7500);
    };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
    if (root.current) observer.observe(root.current);
    document.addEventListener('visibilitychange', sync);
    sync();
    // Only the next picture is warmed, after the initial page has painted.
    const warm = setTimeout(() => { if (inView && !document.hidden) void loadSlide(slides[next]).catch(() => {}); }, 4500);
    return () => {
      active = false;
      clearInterval(timer);
      clearTimeout(warm);
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [index, paused, slides]);

  function picture(slideIndex: number, leaving: boolean) {
    const slide = slides[slideIndex];
    return <div key={slideIndex} className={`hero-slide ${leaving ? 'hero-slide--previous' : previous === null ? '' : 'hero-slide--active'}`} aria-hidden={leaving || undefined}><picture>
      <source media="(max-width: 760px)" srcSet={slide.mobile.srcSet || slide.mobile.src} sizes={slide.mobile.sizes}/>
      <img {...slide.desktop} alt={leaving ? '' : slide.desktop.alt} loading="eager" fetchPriority={slideIndex === 0 && previous === null ? 'high' : 'auto'}/>
    </picture></div>;
  }

  return <div ref={root} className="hero-slideshow" data-slide={index} data-playing={!paused}>
    {previous !== null && picture(previous, true)}
    {picture(index, false)}
    <div className="hero-slider-controls" role="group" aria-label={en ? 'Hero slideshow controls' : 'التحكم في صور الواجهة'}>
      <button type="button" className="hero-slider-pause" onClick={() => setPaused(value => !value)} aria-label={en ? (paused ? 'Play slideshow' : 'Pause slideshow') : (paused ? 'تشغيل عرض الصور' : 'إيقاف عرض الصور')}>
        {paused ? <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="m4 2 8 5-8 5z" fill="currentColor"/></svg> : <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2v10M10 2v10" stroke="currentColor" strokeWidth="2"/></svg>}
      </button>
      {slides.map((_, slideIndex) => <button type="button" key={slideIndex} className="hero-slider-dot" aria-label={en ? `Show image ${slideIndex + 1}` : `عرض الصورة ${slideIndex + 1}`} aria-pressed={index === slideIndex} onClick={() => { void select(slideIndex); }}><span/></button>)}
    </div>
  </div>;
}
