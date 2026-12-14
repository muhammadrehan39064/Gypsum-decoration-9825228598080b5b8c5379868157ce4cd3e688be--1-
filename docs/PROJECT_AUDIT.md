# Project audit

> **Historical record.** This file describes the project as it was audited before the December 2026 fixes. Statements below that clsx/tailwind-merge were retained, that no dependencies were installed, or that assets live in `public/images/source` describe that earlier baseline and are no longer the current project state. See README.md, PERFORMANCE.md and the resolution section below for the final configuration.

## Audit resolution — 13 December 2026

All findings from the follow-up accessibility, SEO, localization, asset, dependency and documentation audit were implemented and verified:

- CTA and testimonial contrast was corrected in the existing charcoal/bronze/ivory palette. Axe-core passed 44 scans across all twenty pages at desktop and phone widths with zero violation groups.
- Canonical URLs, Arabic/English/x-default hreflang, Open Graph and Twitter metadata, a 1200×630 preview image, LocalBusiness URLs and a 20-entry sitemap are generated when `NEXT_PUBLIC_SITE_URL` is set. `.env.example` documents the required origin; no production domain was invented. `robots.txt` advertises the sitemap only when the origin exists.
- English deep-link 404s (including unknown English service slugs) now return HTTP 404 with `<html lang="en" dir="ltr">` and the English not-found interface in the server response. Arabic 404s remain Arabic. Both are `noindex`.
- Arabic typography now uses one self-hosted 58,188-byte variable WOFF2 subset (weights 400-700) with a single Arabic-only preload. English pages preload no Arabic font.
- Error boundaries were added at global, Arabic and English scopes. Verified route scripts and axe-core checks were added to the project.
- `public/` was reduced from 28,292,584 bytes in 100 files to 1,996,595 bytes in 21 files. Client originals, generated source PNGs, the unreviewed source video and unpublished derivatives are preserved under `client-assets/`; the Arabic font source and license are under `assets/fonts/`.
- Unused `clsx` and `tailwind-merge` dependencies, the unused `GlowField` component and injected Uiverse CSS were removed. Playwright and axe-core are development-only verification dependencies. `.gitignore` and `.env.example` were added.
- Final verification: TypeScript, ESLint and production build pass; 20 pages and 45 resources pass metadata/resource checks; 44 axe scans pass; 520 responsive checks, 600 bilingual checks, 8 slideshow scenarios and 16 testimonial scenarios pass in Chrome and WebKit. See PERFORMANCE.md and RESPONSIVE_QA.md for current measurements and limits.

## Environment audited

Environment audited before implementation: Node v24.21.0, npm 11.19.0, Git 2.56.0.windows.1.

The existing project contained a default App Router homepage, root layout, Tailwind stylesheet, TypeScript config, ESLint config, next.config.ts and lockfile. node_modules was present. `npm ls --depth=0` found no missing packages.

Installed versions retained: Next.js 16.4.6; React and React DOM 19.3.0; TypeScript 5.9.3; Tailwind CSS and @tailwindcss/turbopack 4.3.3; ESLint 9.39.5; eslint-config-next 16.4.6. Existing clsx, lucide-react and tailwind-merge dependencies were preserved. No dependencies were installed or upgraded.

The existing Next.js configuration, Tailwind Turbopack integration, package scripts, TypeScript paths and ESLint configuration were preserved. App Router pages are Server Components by default. Client code is limited to navigation, gallery filtering and the error boundary.

32 JPEGs and one MP4 were found in public/images. No client ZIP archives or applicable AGENTS.md files were found in the workspace. See IMAGE_AUDIT.md for the full visual inventory.

## Final cleanup — 22 November 2026

- Closed service routing to the five generated service slugs. Removed the unused Cache Components/partial-prefetch configuration and footer cache directive so unknown service URLs return HTTP 404 instead of a streamed HTTP 200. All ten real pages remain prerendered.
- Fixed services-page heading order, the floating contact link's landmark placement, skip-link focus, and mobile navigation's active-service state and ARIA control reference.
- Repaired the corrupted FAQ minus character, removed duplicate brand text in page titles, and aligned the favicon with the charcoal/bronze palette.
- Converted the responsive check to ESM to match the project's lint rules; each route now uses an isolated browser page instead of interrupting the previous page's prefetch requests.
- Production build, TypeScript, and ESLint passed. Production dependency audit reported zero vulnerabilities.
- HTTP checks passed for ten pages and 31 internal resources, contact links, structured data, metadata endpoints, and three invalid URL cases with HTTP 404 and noindex.
- Axe-core found zero violations in 20 scans across all ten pages at phone and desktop sizes, including expanded menus/FAQs and an active gallery filter. Automated accessibility checks do not replace a complete assistive-technology audit.
- Skip-link and FAQ keyboard activation passed in Chrome and WebKit. The final Chrome/WebKit responsive run passed all 260 page/viewport checks with zero layout failures or page errors. See RESPONSIVE_QA.md for device-testing limits.

The final result is local. A verified production origin is still needed for canonical URLs and a populated sitemap before deployment, as documented in the README. No physical iPhone was available.

## English version and performance

Arabic remains the default at the existing URLs. Ten English pages under `/en` use a separate static root layout with correct document language and LTR direction. Header language links preserve the equivalent page. Shared navigation, footer, services, gallery, contact text, image descriptions, process steps, FAQ, and metadata are translated. Language alternates and twenty sitemap URLs are emitted when the production origin is configured.

No npm runtime dependency was added. The Arabic font subset, high-priority critical images, optimized native image props, AVIF/WebP formats, and disabled automatic route prefetching reduce initial loading work. Build/TypeScript/lint and HTTP checks across twenty pages and 42 resources passed. Chrome/WebKit completed 600 bilingual layout checks with no failures or runtime errors. Final axe-core scans of eleven pages reported zero violations. Latest measured homepage scores were 100/100 for both desktop versions, 94/100 for Arabic mobile, and 97/100 for English mobile; the mobile 100 target remains unmet. See PERFORMANCE.md for conditions and limitations.

## Luxury residential redesign

The subsequent redesign introduces the labelled AI reference hero, dedicated mobile crop, dark charcoal navigation, bronze accents, larger Arabic display copy, native serif English headings, borderless services, asymmetric inspiration gallery, and framed consultation section. Its supplied installation photos retain their original classifications. The floating contact control follows the document direction. Arabic font preloading is now explicitly restricted to the Arabic layout, correcting a generated font preload that also reached English pages.

The final luxury build, TypeScript, ESLint, twenty-page HTTP checks and 44 resources passed. The final Chrome/WebKit sweep passed 600 bilingual checks with zero failures or page errors. Axe-core found zero violations across all twenty pages with the mobile menu open. Phone, desktop, and full-page screenshots were visually reviewed.

Latest luxury scores are Arabic 100 desktop / 83 mobile and English 99 desktop / 76 mobile. Host CPU calibration was approximately half that in the earlier bilingual runs, so these are not a controlled performance comparison; the 100 mobile target remains unmet. See PERFORMANCE.md and performance-results-luxury.json. LUXURY_DESIGN.md records the generated asset paths, built-in generation mode, full prompt, and responsive crop.
