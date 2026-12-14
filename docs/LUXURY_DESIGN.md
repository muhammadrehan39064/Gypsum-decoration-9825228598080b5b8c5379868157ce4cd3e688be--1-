# Luxury residential redesign

The visual direction is contemporary private homes and villas in Riyadh: charcoal, limestone, walnut, and restrained bronze. Arabic remains the default and all twenty Arabic/English routes remain statically generated.

Changes include a full-width interior hero, residential opening copy, larger Arabic display text, original Arial/Helvetica headings in English, dark navigation, understated rectangular controls, borderless service presentations, an asymmetric inspiration gallery, and a framed consultation section. Supplied installation imagery remains distinguished from reference concepts. The floating contact control follows the reading direction and the hero has dedicated mobile crops. The current four-image slideshow is documented in `HERO_SLIDESHOW.md`.

## Generated reference image

Mode: built-in image-generation tool. The image is a design reference, not evidence of completed work. The visible hero badge was removed in both languages at the user's request; provenance remains documented here.

Workspace assets:

- Original: `client-assets/originals/generated/luxury-majlis-reference-v2.png`
- Wide WebP: `public/images/hero/luxury-majlis-reference-v2.webp`
- Mobile WebP: `public/images/hero/luxury-majlis-reference-v2-mobile.webp`

The wide image is 1672×941. The mobile asset is a 530×941 centre crop from x=571, encoded as WebP at quality 84. Next's image optimizer serves responsive AVIF/WebP versions. Both source variants are selected using a native `<picture>` element; no image carousel or animation library was added.

Final generation prompt:

> Use case: photorealistic-natural. Asset type: wide website hero photograph, 2048x1152 landscape composition. Create an exceptionally refined contemporary Saudi villa majlis / private reception room in Riyadh, an architectural interior design reference concept. High ceiling with beautifully precise layered gypsum planes and concealed warm linear lighting; warm limestone and subtle plaster walls; walnut wall panels; restrained brushed bronze accents; generous low ivory sofas and textured cushions; sculptural dark wood coffee tables. A quiet, sophisticated private home, not a hotel lobby or palace. Editorial architectural photography, real material texture, impeccable proportions, natural perspective, eye-level wide camera, warm evening light balanced with soft daylight, no excessive orange cast. Palette: bone white, limestone greige, espresso wood and bronze. Main room and furniture visible in center and left; calmer darker architectural wall area on right suitable for a white Arabic text overlay added separately by the website. Image must still crop beautifully to a centered mobile portrait. Luxury through materials, light and space, no ornate gold excess, no chandeliers, no people, no flags, no logos, no text, no watermark. Deliver the image only, not a screenshot or website mockup.

## Verification

Phone and desktop screenshots were visually reviewed in both languages. The full-width composition and portrait crop were checked directly. The generated image is kept out of claims about supplied or completed projects. Performance and browser verification results are recorded separately in the project audit and performance notes.

Final checks: production build, TypeScript, ESLint, twenty-page HTTP/resource checks, 520 responsive checks and 600 bilingual language/layout checks in Chrome/WebKit, and 44 axe-core scans all passed. The mobile performance target remains unmet; see PERFORMANCE.md for the latest scores and test-host calibration limits.
