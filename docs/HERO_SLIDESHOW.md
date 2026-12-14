# Hero slideshow update

Four coordinated luxury-interior images rotate physically from left to right, in Arabic and English. Each image stays for 7.5 seconds, with a 1.1-second transform transition. Text remains stationary. Autoplay starts on page load and continues after clicking or focusing an image dot. Only the pause button explicitly pauses rotation; hidden tabs and an off-screen hero temporarily suspend it. Reduced-motion preferences remove the sliding animation while keeping automatic image changes and a working pause button. Only the first image is rendered initially; the next image is warmed after 4.5 seconds while the hero is visible. No carousel dependency was added.

The visible hero provenance badge was removed at the user's request. Provenance is retained here in the project notes. English headings now use the existing Arial/Helvetica sans-serif family; the Arabic UI font is unchanged.

## Verification

Production build, TypeScript, and ESLint pass. Route verification covers all 20 pages and 45 internal resources. The bilingual layout suite passes 600 checks across Chrome and WebKit, the responsive suite passes 520 page/viewport checks, and 44 axe-core scans report zero violation groups. The slideshow suite passes eight scenarios across both languages and engines, including autoplay, physical rightward motion, pause/resume, wraparound, image decoding, mobile crops, and reduced motion. WebKit checks emulate iOS layouts; a physical iPhone was not used. These checks do not establish a Lighthouse score of 100; earlier measured performance and its limitations remain in `PERFORMANCE.md`.

## Workspace assets

First slide: `public/images/hero/luxury-majlis-reference-v2.webp` and `public/images/hero/luxury-majlis-reference-v2-mobile.webp` (existing generated reference).

- `public/images/hero/luxury-hero-stone-v3.webp`
- `public/images/hero/luxury-hero-stone-v3-mobile.webp`
- Original: `client-assets/originals/generated/luxury-hero-stone-v3.png`

- `public/images/hero/luxury-hero-walnut-v3.webp`
- `public/images/hero/luxury-hero-walnut-v3-mobile.webp`
- Original: `client-assets/originals/generated/luxury-hero-walnut-v3.png`

- `public/images/hero/luxury-hero-arches-v3.webp`
- `public/images/hero/luxury-hero-arches-v3-mobile.webp`
- Original: `client-assets/originals/generated/luxury-hero-arches-v3.png`

## Generation mode and final prompts

The three new images were created with the built-in image-generation tool. Wide outputs are 1672×941; mobile derivatives are centred 530×941 crops, WebP quality 82. Originals are preserved in the workspace.

### stone

Use case: photorealistic-natural. Asset: wide luxury interiors website hero, 2048x1152 landscape. Editorial architectural photography, exceptionally refined authentic contemporary private Saudi home, real material textures, natural eye-level wide perspective, impeccable proportions. Colour palette must remain warm bone white, limestone greige, espresso walnut, and restrained bronze, balanced lighting without orange cast. Compose a coherent spacious room with the main furniture near the centre so a narrow central portrait crop also works. Keep the right side relatively calm for an Arabic text overlay added by the website; no text in the image. No people, no logos, no watermarks, no flags, no ornate gold excess, no chandeliers, no hotel-lobby styling. Deliver only the interior image, not a website mockup. Scene: A serene formal Saudi villa majlis in warm ivory limestone and travertine, long cream upholstered sofas, elegant recessed gypsum ceiling with thin warm cove lighting, subtly arched wall recesses, walnut coffee tables and restrained brushed bronze details, soft morning light.

### walnut

Use case: photorealistic-natural. Asset: wide luxury interiors website hero, 2048x1152 landscape. Editorial architectural photography, exceptionally refined authentic contemporary private Saudi home, real material textures, natural eye-level wide perspective, impeccable proportions. Colour palette must remain warm bone white, limestone greige, espresso walnut, and restrained bronze, balanced lighting without orange cast. Compose a coherent spacious room with the main furniture near the centre so a narrow central portrait crop also works. Keep the right side relatively calm for an Arabic text overlay added by the website; no text in the image. No people, no logos, no watermarks, no flags, no ornate gold excess, no chandeliers, no hotel-lobby styling. Deliver only the interior image, not a website mockup. Scene: An intimate contemporary Saudi villa family lounge, rich walnut panelled feature wall, sculptural ivory seating, low dark stone coffee table, refined gypsum ceiling with warm indirect lighting and precise recessed linear channels, quiet evening ambiance with daylight through sheer curtains.

### arches

Use case: photorealistic-natural. Asset: wide luxury interiors website hero, 2048x1152 landscape. Editorial architectural photography, exceptionally refined authentic contemporary private Saudi home, real material textures, natural eye-level wide perspective, impeccable proportions. Colour palette must remain warm bone white, limestone greige, espresso walnut, and restrained bronze, balanced lighting without orange cast. Compose a coherent spacious room with the main furniture near the centre so a narrow central portrait crop also works. Keep the right side relatively calm for an Arabic text overlay added by the website; no text in the image. No people, no logos, no watermarks, no flags, no ornate gold excess, no chandeliers, no hotel-lobby styling. Deliver only the interior image, not a website mockup. Scene: An expansive contemporary villa reception room in Riyadh with tall softly arched windows, pale natural stone walls, warm taupe sofas, sculptural dark wood coffee tables, a beautifully proportioned layered gypsum ceiling and discreet bronze accents, soft late afternoon light.

