# Responsive verification — 22 November 2026

Production build passed after the mobile fixes.

## Browser checks

- All ten pages at 320×568, 375×667, 390×844, 430×932, 600×800, 768×1024, 820×1180, 844×390, 932×430, 1024×768, 1280×800, 1440×900, and 1920×1080.
- Installed Chrome and Playwright WebKit: 260 page/viewport checks, zero layout failures. Checks cover horizontal overflow, viewport expansion, clipped text, overlapping header controls, and primary touch targets.
- Menu opening and closing after navigation, FAQ expansion, and gallery filtering passed in both engines at the tested sizes.
- Separate homepage checks around CSS breakpoints, from 320px through 2560px, found no page or header overflow in either engine.
- Link-based navigation through all ten pages passed in desktop WebKit and iPhone 13 WebKit emulation, with no page errors.
- Reviewed image-loaded homepage, gallery, and contact screenshots at representative phone, tablet, and desktop widths. Screenshots and raw report are in the system temporary directory under `riyadh-responsive`.

## Fixes applied

- Phone and menu controls now have minimum 44×44 CSS pixel targets; gallery filters have a minimum height of 44px.
- Added an accessible name to the icon-only phone control.
- Added `viewport-fit=cover` and safe-area padding for the page, fixed WhatsApp control, and footer.
- Stabilized text sizing on iOS rotation while preserving pinch-to-zoom.

## Limits and observations

No physical iPhone or iOS simulator was connected. WebKit emulation verifies browser-engine behavior and layout, but cannot verify device notches, Safari's changing browser chrome, or hardware behavior. Safe-area CSS is implemented; actual nonzero device insets remain unverified.

The final cleanup run passed all 260 page/viewport checks with zero layout failures and zero page errors. Each route uses an isolated browser page, so the test does not interrupt a previous page's prefetch requests during setup. Menu navigation, FAQ expansion, and gallery filtering are still exercised through the actual controls.

The final production build, TypeScript, ESLint, HTTP/404 checks, and 20 axe-core accessibility scans also passed. See PROJECT_AUDIT.md for the fixes and verification scope.

Run `scripts/verify-responsive.mjs` as documented in the README to repeat the checks.

## Post-audit verification — 13 December 2026

The final production build passed with localization and asset cleanup applied. The current `verify-responsive.mjs` run passed 520 page/viewport checks (twenty Arabic/English pages at thirteen widths) in Chrome and WebKit with zero layout failures, overlapping controls, clipped text or page errors. `verify-i18n.mjs` passed 600 checks in both engines, and the axe-core sweep passed 44 scans with zero violation groups. The slideshow suite passed 8 scenarios and the testimonial-motion suite passed 16 scenarios. Canonical URLs, hreflang, Open Graph/Twitter images and the 20-entry sitemap were verified against a temporary localhost origin; the production domain still must be supplied at build time.

## Bilingual update

The subsequent `verify-i18n.mjs` run passed 600 checks across Arabic and English, all twenty pages, fifteen widths from 320px through 1920px, and Chrome/WebKit. It also followed actual language links and checked that an English-configured browser receives Arabic at `/`. No layout failures, untranslated English body copy, or page errors were reported. English screenshots and the report are in the temporary `riyadh-i18n` directory. See PERFORMANCE.md for measured performance and the mobile score limitation.
