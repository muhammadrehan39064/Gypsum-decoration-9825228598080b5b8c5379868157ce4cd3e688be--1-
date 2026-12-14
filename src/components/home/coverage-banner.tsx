import { coverage } from '@/data/site';
import type { Locale } from '@/lib/locale';

function CoverageFlag({ code }: { code: string }) {
  return <span className="coverage-flag"><img src={`/images/flags/${code}.svg`} alt="" width="36" height="27" loading="lazy" decoding="async" aria-hidden="true"/></span>;
}

export default function CoverageBanner({ locale = 'ar' }: { locale?: Locale }) {
  if (!coverage.countries.length) return null;

  const en = locale === 'en';
  const heading = en ? coverage.headingEn : coverage.headingAr;
  const subheading = en ? coverage.subheadingEn : coverage.subheadingAr;
  const names = coverage.countries.map((country) => en ? country.nameEn : country.nameAr);
  const repeats = 3;

  return <section className="coverage-section" aria-labelledby="coverage-heading" dir={en ? 'ltr' : 'rtl'} data-coverage-status={coverage.confirmed ? 'confirmed' : 'proposed'}>
    <div className="coverage-map" aria-hidden="true"/>
    <div className="container coverage-inner">
      <div className="coverage-copy">
        <span className="eyebrow">{en ? 'International reach' : 'حضور دولي'}</span>
        <h2 id="coverage-heading">{heading}</h2>
        <p>{subheading}</p>
      </div>
      <p className="sr-only">{en ? `Countries served: ${names.join(', ')}.` : `الدول التي نخدمها: ${names.join('، ')}.`}</p>
      <div className="coverage-marquee" aria-hidden="true">
        <div className="coverage-track">
          {[0, 1].map((track) => <div className="coverage-group" key={track}>
            {Array.from({ length: repeats }).flatMap((_, set) => coverage.countries.map((country) => <span className={`coverage-item${set > 0 ? ' coverage-duplicate' : ''}`} key={`${track}-${set}-${country.code}`} dir={en ? 'ltr' : 'rtl'}>
              <CoverageFlag code={country.code}/>
              <span className="coverage-country">{en ? country.nameEn : country.nameAr}</span>
            </span>))}
          </div>)}
        </div>
      </div>
    </div>
  </section>;
}
