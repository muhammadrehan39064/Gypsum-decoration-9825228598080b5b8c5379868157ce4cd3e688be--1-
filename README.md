# ديكورات جبس بورد الرياض

Arabic-first, RTL business website for gypsum board, ceiling, wall and painting services in Riyadh. The site keeps the existing Next.js App Router, React, TypeScript and Tailwind design. Arabic is served at `/` and English at `/en`.

The site has no database, authentication, API routes or server actions. All twenty content pages are prerendered. `npm run build` produces both:

- `out/` — a complete static deployment for any HTML/CSS/JS host.
- `.next/` — a standard Next.js production build for Node.js hosting with native image optimization and the localized 404 proxy.

## Why the browser showed a directory listing

The project was being opened through VS Code Live Server, which served the **project root** as plain files. A Next.js application cannot run from raw source files, so the browser listed `src/`, `public/`, `docs/`, etc. instead of rendering the site.

That is fixed in two ways:

1. `npm run dev` runs the real Next.js development server at <http://localhost:3000>.
2. `.vscode/settings.json` now points Live Server and Live Preview at `/out`. Run `npm run build:static` once, then restart Live Server. It will serve the exported website rather than the source tree.

Never serve the project root with a static server in production. It exposes source, development assets and potentially local environment files. Deploy `out/` or run the Node.js server.

## Requirements

- Node.js **20.9 or newer** (Node 22 LTS recommended)
- npm 9 or newer (npm 10+ recommended)

## Installation

```bash
npm ci
```

`npm install` also works, but `npm ci` is reproducible and is the recommended install for CI and deployment.

## Development

```bash
npm run dev
```

Open <http://localhost:3000>. Arabic is the default; use the header language switch for `/en`.

Do not open the project with Live Server without the included workspace setting. If Live Server was already running, stop and restart it after building `out/`.

Do not open `out/index.html` directly through `file://`. Next.js assets use absolute paths, so the export must be served over HTTP by Live Server, `npm run start:static`, or a production static host.

## Production builds

### Both targets (recommended before hand-off)

```bash
npm run build
```

This runs the static export first and the Node.js production build second, so `.next/` is left ready for `npm start` and `out/` is ready for static hosting.

### Static export only

```bash
npm run build:static
```

Output: `out/` — contains `index.html`, all routes, `_next/` assets, images and fonts. No server code is required.

`build:static` also leaves `.next/` in static-export mode. Run `npm run build:server` (or the combined `npm run build`) before `npm start`; the static preview uses `out/`, not `.next/`.

### Node.js production build only

```bash
npm run build:server
npm start
```

`npm start` uses `next start` and preserves Next.js image optimization and the English 404 proxy. Set the port if needed:

```bash
npm start -- -p 8080
```

### Preview the static build locally

```bash
npm run start:static
```

The small zero-dependency server in `scripts/serve-static.mjs` serves `out/` with clean URLs, security headers, compression and correct 404 handling. Use another port when the Node server is also running:

```bash
PORT=3001 npm run start:static
```

## Deployment

### Static hosting (Netlify, Cloudflare Pages, S3, Nginx, Apache, GitHub Pages)

1. Set the verified production origin **before building**:

   ```bash
   NEXT_PUBLIC_SITE_URL=https://www.example.com npm run build:static
   ```

2. Upload the **contents of `out/`** to the web root. Do not upload the repository root.
3. Configure the host to serve directory indexes. The export uses trailing slashes: `/about/` is `out/about/index.html`, `/en/services/` is `out/en/services/index.html`, and `/` is `out/index.html`. Most static hosts do this automatically.
4. Point the host's 404 page at `out/404.html`. The page is bilingual. The included static preview server additionally routes unknown `/en/*` paths to the English 404 page, matching the Node.js behavior.

Netlify/Cloudflare Pages settings:

- Build command: `npm run build:static`
- Publish directory: `out`
- Environment variable: `NEXT_PUBLIC_SITE_URL=https://www.example.com`

GitHub Pages requires preserving `.nojekyll` support. Add an empty `.nojekyll` file to `out/` after building if the host does not already ignore Jekyll processing.

Nginx example:

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/gypsum/out;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;
    location = /404.html {
        internal;
    }

    location /_next/static/ {
        try_files $uri =404;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location /images/ {
        try_files $uri =404;
        add_header Cache-Control "public, max-age=2592000, stale-while-revalidate=86400";
    }

    location /fonts/ {
        try_files $uri =404;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
}
```

Static-export trade-offs:

- The static export uses the existing pre-compressed WebP files and does not run Next.js on-demand image resizing. The Node.js deployment retains AVIF/WebP optimization through `next/image`.
- The static export has no runtime proxy. Real English routes work normally; unknown `/en/*` URLs show the bilingual `404.html` unless the host has a path-aware 404 rule. The included `serve-static.mjs` implements the English 404 behavior.
- The static export has no runtime request handling. All content and client interactivity (hero slideshow, gallery filters, menu, FAQ, motion controls) work because they are already static/client-side.

### Node.js hosting (VPS, Docker, Render, Railway, Fly.io, Vercel)

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://www.example.com npm run build:server
npm start
```

Run behind a TLS reverse proxy. Keep `public/` and `.next/static/` available to the server, and forward requests to the port used by `next start` (default `3000`). On Vercel, use the native Next.js preset and set the build command to `npm run build:server`; no static upload is needed.

## Production configuration

`NEXT_PUBLIC_SITE_URL` must be the verified HTTPS origin only, with no trailing slash, path, query or fragment:

```bash
# .env.local (not committed)
NEXT_PUBLIC_SITE_URL=https://www.example.com
```

See `.env.example`. It is read at build time. When present it enables:

- per-page canonical URLs;
- Arabic/English/x-default hreflang;
- absolute Open Graph and Twitter image URLs;
- LocalBusiness `url`/`image` fields;
- a 20-entry bilingual sitemap and robots sitemap discovery.

When it is absent, canonical and social-image URLs are intentionally omitted and the sitemap is empty. No domain is invented.

## Checks

```bash
npm ci
npm run typecheck
npm run lint
npm run build
```

Start the Node production server and run the existing checks in a second terminal:

```bash
npm start
npm run verify:site
npm run verify:a11y
npm run verify:responsive
npm run verify:i18n
npm run verify:slideshow
npm run verify:testimonials
```

The same checks can run against the static export:

```bash
PORT=3001 npm run start:static
SITE_TEST_URL=http://localhost:3001 npm run verify:site
SITE_TEST_URL=http://localhost:3001 npm run verify:a11y
SITE_TEST_URL=http://localhost:3001 npm run verify:responsive
SITE_TEST_URL=http://localhost:3001 npm run verify:i18n
SITE_TEST_URL=http://localhost:3001 npm run verify:slideshow
SITE_TEST_URL=http://localhost:3001 npm run verify:testimonials
```

Playwright launches Chrome and WebKit by default. If WebKit is unavailable in the environment, run Chromium-only (the same prefix works for `verify:i18n`, `verify:slideshow` and `verify:testimonials`):

```bash
VERIFY_ENGINES=chromium npm run verify:responsive
```

Note: on the machine used for this hand-off, Playwright WebKit failed every network navigation with `WebKit encountered an internal error` (including `https://example.com`), so the WebKit half of the responsive/i18n checks could not be executed here. Chromium checks passed. WebKit should be rerun on a working CI/browser environment before claiming cross-engine verification.

To verify canonical URLs and the populated sitemap against a temporary origin:

```bash
NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3000 npm run build:server
npm start
EXPECT_SITE_URL=http://127.0.0.1:3000 npm run verify:site
```

Rebuild without the temporary value before deployment. Never commit `.env.local`.

## Pages

- `/` — homepage: services, installation imagery, process, FAQ and WhatsApp contact.
- `/about` — business introduction and approach.
- `/services` — five services.
- `/services/gypsum-board`
- `/services/interior-exterior-painting`
- `/services/homes-villas`
- `/services/ceiling-design`
- `/services/wall-decoration`
- `/gallery` — supplied photographs and reference designs with interactive filters.
- `/contact` — phone, email, WhatsApp and address.

Every page has an English version under `/en`. Unknown Arabic paths use the bilingual global 404. The Node.js server and `scripts/serve-static.mjs` return the English 404 page for unknown `/en/*` paths with HTTP 404.

## Project structure

```text
.
├── src/
│   ├── app/
│   │   ├── (ar)/                  # Arabic root layout and pages
│   │   ├── (en)/en/               # English root layout and pages
│   │   ├── global-error.tsx
│   │   ├── global-not-found.tsx
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/                # header, footer
│   │   ├── home/                  # hero, process, testimonials
│   │   ├── services/              # service cards
│   │   ├── ui/                    # shared elements and optimized image
│   │   └── gallery.tsx
│   ├── data/                      # bilingual copy and content
│   ├── lib/                       # locale, metadata, SEO, schema
│   └── proxy.ts                   # localized English 404 (Node build only)
├── public/
│   ├── fonts/                     # self-hosted Arabic WOFF2
│   └── images/                    # hero, services, gallery, social preview
├── scripts/
│   ├── build.mjs                  # dual/static/server builds
│   ├── serve-static.mjs           # static preview server
│   ├── verify-*.mjs               # Playwright/axe verification
│   ├── audit-images.mjs
│   ├── organize-assets.mjs
│   ├── download-font.mjs
│   └── subset-font.py
├── assets/fonts/                  # source font and license (not served)
├── client-assets/                 # client originals and unreviewed assets (not served)
├── docs/                          # audits, image inventory, QA reports
├── .vscode/settings.json          # serves out/ through Live Server/Preview
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── AGENTS.md
└── README.md
```

Generated and ignored: `.next/`, `out/`, `node_modules/`, `*.tsbuildinfo`, test reports and local environment files.

## Content, images and fonts

- Business data: `src/data/site.ts`.
- Arabic service copy and FAQs: `src/data/services.ts`.
- English services, FAQs and gallery copy: `src/data/en.ts`.
- Gallery entries: `src/data/gallery.ts`.
- Testimonials are explicitly labelled illustrative samples, not real customer endorsements.

All 32 client originals remain untouched outside the deployment in `client-assets/originals/`. Only optimized derivatives are published under `public/images/`. See `docs/IMAGE_AUDIT.md`, `docs/image-inventory.json`, `docs/LUXURY_DESIGN.md` and `docs/HERO_SLIDESHOW.md`.

Arabic pages preload one self-hosted, subsetted Noto Sans Arabic variable face (`public/fonts/arabic-ui.woff2`, about 58 KB). English pages use system fonts and preload no Arabic font. The source font and SIL Open Font License remain in `assets/fonts/` and are not served.

The source video is preserved at `client-assets/videos/client-source.mp4` and is not served by the site.

## Security and caching

- `.gitignore` excludes `.env*` (except `.env.example`), build output, editor-specific files and test artifacts.
- Node.js production responses disable `X-Powered-By` and send `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` headers.
- `scripts/serve-static.mjs` sends the same headers, an additional `frame-ancestors` CSP restriction, Brotli/gzip compression for text assets, immutable caching for hashed `_next/static` files and long-lived caching for images/fonts.
- HTML is always revalidated, so content updates are picked up immediately.
- Deploy only `out/` on static hosts. The project root contains development-only source and assets and must not be exposed.

## Known limitations

- No production domain has been assigned. Canonical URLs, social URLs and the sitemap remain intentionally empty until `NEXT_PUBLIC_SITE_URL` is set to the verified origin.
- Static export sacrifices Next.js native image optimization and the runtime English 404 proxy. The Node.js deployment retains both.
- Automated accessibility checks do not replace a full assistive-technology audit.
- Physical iPhone/Safari testing has not been performed in this environment.
- Playwright WebKit network navigation is currently broken on this machine; see the verification note above.
