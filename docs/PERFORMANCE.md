# Bilingual performance verification — 22 November 2026

The website remains Arabic first at `/`. English is available at `/en`, with matching translated pages and a same-page language switch. Both versions are statically generated. No translation service, middleware language detection, translation library, cookie lookup, or client-side dictionary provider was added.

## Post-audit asset and initial-load measurements — 13 December 2026

These are local, unthrottled production-server measurements, not Lighthouse scores. They record the effect of the asset and font cleanup and are not a controlled comparison with the earlier Lighthouse runs below. Playwright loaded each homepage once in installed Chrome at 390×844 and 1440×900, waited for network idle plus 2.5 seconds, and read Resource Timing and buffered Layout Instability/LCP entries.

| Page / viewport | Initial transfer | JavaScript | Images | Arabic font | CSS | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Arabic / phone | 246 KB | 141 KB | 33 KB | 57 KB | 15 KB | 224 ms | 0 |
| English / phone | 189 KB | 141 KB | 33 KB | 0 KB | 15 KB | 256 ms | 0 |
| Arabic / desktop | 332 KB | 141 KB | 119 KB | 57 KB | 15 KB | 284 ms | 0 |
| English / desktop | 275 KB | 141 KB | 119 KB | 0 KB | 15 KB | 348 ms | 0 |

Transfer totals are compressed bytes for the resources requested during the initial viewport load; they are not full-page weight and exclude images that remain lazy-loaded. Unthrottled localhost LCP values are not comparable to Lighthouse's throttled mobile simulation. The important regression checks are that Arabic preloads one 57 KB font, English preloads none, and all four runs record zero layout shift.

Asset changes:

- `public/` fell from 28,292,584 bytes in 100 files in the pre-audit backup to 1,996,595 bytes in 21 files: a 93% reduction. Unpublished originals, generated source PNGs and the source video moved to `client-assets/` outside the deployment.
- The Arabic face changed from the 192,144-byte static Regular font to one 58,188-byte subsetted variable WOFF2 covering weights 400-700. This keeps the 500/600 weights the design uses, avoids a second font request and adds no English font request.
- The largest gallery derivative was re-encoded from 222,122 to 99,590 bytes, and duplicate byte-identical photographs and unused default SVG assets were removed.
- A 1200×630 social preview JPEG was added for link previews.
- Playwright and axe-core were added as development-only verification dependencies. No runtime UI, carousel, animation or translation package was added.

The Lighthouse scores below still predate this cleanup and the four-image hero update. They are retained as historical measurements and are not evidence that these asset changes improved Lighthouse. The mobile 100 target remains unmet.

## Current luxury redesign: measured homepage scores

These measurements predate the four-image hero update documented in `HERO_SLIDESHOW.md`. The slideshow adds no carousel library, renders only the first image initially, and delays warming the next picture. Lighthouse has not been rerun for this revision, so these scores must not be described as measurements of the current slideshow build.

| Version | Mobile performance | Desktop performance |
| --- | --- | --- |
| Arabic | 83/100 | 100/100 |
| English | 76/100 | 99/100 |

These are the latest local measurements for the luxury design. The mobile 100 target remains unmet. They must not be presented as a controlled code-only comparison with the earlier build: Lighthouse's host CPU benchmark index fell from approximately 1,578?1,659 in the previous mobile runs to approximately 805?808 in these runs. Lower host CPU capacity is a plausible contributor to the longer blocking times, not proof of their sole cause. A stable test host and the deployed origin are needed for a reliable comparison.

Both current homepages recorded zero cumulative layout shift. English now downloads no Arabic font: an unnecessary framework-generated cross-language font preload was replaced with an explicit Arabic-only font preload. No new client JavaScript library was added. Current metric values, host calibration, font bytes, and script bytes are in `performance-results-luxury.json`. Raw reports are in the temporary directory as `riyadh-luxury-performance-<ar|en>-<mobile|desktop>.json`.

## Previous bilingual build: measured homepage scores

Local production build, headless Chrome, Lighthouse's default mobile simulation and desktop preset. The final measurements use the same performance category and normal throttling presets, without disabling audits or modifying the page for the benchmark.

| Version | Mobile performance | Desktop performance |
| --- | --- | --- |
| Arabic | 94/100 | 100/100 |
| English | 97/100 | 100/100 |

The Arabic homepage measured 82/100 on mobile before this work. Both final homepages recorded zero cumulative layout shift. Exact tool versions and metric values are in `performance-results.json`; raw reports were saved to the system temporary directory as `riyadh-performance-final-<ar|en>-<mobile|desktop>.json`.

**The requested 100/100 target was achieved in the desktop runs, but was not achieved in the mobile runs.** These are local lab measurements of the two homepages, not a claim about every page or a deployed origin. Scores vary with hardware, network, browser, server/image cache, and Lighthouse version. Physical iPhone performance and live hosting have not been measured.

## Changes that reduce load work

- Arabic UI font reduced from 192,144 bytes to 58,188 bytes as a subsetted variable WOFF2 with a real 400-700 axis, retaining required characters and Arabic shaping. English pages use system fonts and do not preload the Arabic font.
- Static photographs use [Next's `getImageProps`](https://nextjs.org/docs/app/api-reference/components/image#getimageprops), retaining responsive sizing and image optimization without per-image client state.
- High fetch priority for critical photographs, lazy loading for other images, and AVIF with WebP fallback.
- Automatic route prefetching disabled so the first visit does not fetch other page payloads.
- English text is rendered at build time; only existing navigation and gallery interactions require client code.

Run Lighthouse against the production server, one run at a time without concurrent browser tests:

```powershell
npm exec --yes --package=lighthouse -- lighthouse http://localhost:3000 --only-categories=performance --output=json --output-path=./arabic-mobile.json --chrome-flags="--headless --no-sandbox"
npm exec --yes --package=lighthouse -- lighthouse http://localhost:3000/en --preset=desktop --only-categories=performance --output=json --output-path=./english-desktop.json --chrome-flags="--headless --no-sandbox"
```

## Functional verification

- Production build, TypeScript, and ESLint.
- HTTP, titles, document language/direction, canonical/hreflang/social metadata, structured data, contact links, 45 resources, sitemap/robots and localized 404 checks across twenty pages.
- 44 axe-core scans (all twenty pages at desktop and phone widths) with zero violation groups.
- 520 responsive checks in Chrome and WebKit (twenty pages, thirteen widths) with zero layout failures or page errors.
- 600 bilingual layout checks in Chrome and WebKit (both languages, all twenty pages, fifteen widths from 320px to 1920px, including landscape sizes and both sides of the navigation breakpoint).
- 8 slideshow scenarios and 16 testimonial-motion scenarios in Chrome and WebKit, covering both languages, phone/tablet/desktop sizes, pause/resume, direction, wraparound and reduced motion.
- Actual language-link navigation, default Arabic in an English-configured browser, translated English visible text, mobile menu navigation, FAQ expansion, and gallery filtering.
- Visual review of English phone and desktop screenshots; no runtime errors in the bilingual browser sweep. WebKit checks are emulation, not physical iPhone testing.
- Axe-core scans include expanded menus/FAQs and an active gallery filter. Automated accessibility checks do not replace a complete assistive-technology audit.
