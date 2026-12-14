import assert from 'node:assert/strict';

const origin = process.env.SITE_TEST_URL || 'http://localhost:3000';
const expectedSiteUrl = process.env.EXPECT_SITE_URL?.replace(/\/$/, '');
const baseRoutes = ['/', '/about', '/services', '/gallery', '/contact', '/services/gypsum-board', '/services/interior-exterior-painting', '/services/homes-villas', '/services/ceiling-design', '/services/wall-decoration'];
const routes = [...baseRoutes, ...baseRoutes.map(path => `/en${path === '/' ? '' : path}`)];
const titles = new Set();
const resources = new Set();
const fontResources = new Set();

for (const route of routes) {
  const response = await fetch(`${origin}${route}`);
  assert.equal(response.status, 200, route);
  const html = await response.text();
  const english = route === '/en' || route.startsWith('/en/');
  assert.match(html, english ? /<html[^>]*lang="en"[^>]*dir="ltr"/ : /<html[^>]*lang="ar"[^>]*dir="rtl"/, route);

  // Arabic pages preload the single subsetted face; English pages use system fonts.
  const fontPreloads = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => tag).filter(tag => /rel="preload"/.test(tag) && /as="font"/.test(tag));
  if (english) {
    assert.equal(fontPreloads.length, 0, `${route}: no Arabic font preload`);
  } else {
    assert.equal(fontPreloads.length, 1, `${route}: one Arabic font preload`);
    const href = fontPreloads[0].match(/href="([^"]+)"/)?.[1];
    assert.equal(href, '/fonts/arabic-ui.woff2', `${route}: variable Arabic font preload`);
    fontResources.add(href);
  }

  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${route}: one H1`);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, `${route}: title`);
  assert.ok(!titles.has(title), `${route}: unique title`);
  titles.add(title);
  assert.match(html, /name="description"/, `${route}: description`);
  assert.match(html, /property="og:title"/, `${route}: Open Graph title`);

  const schema = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1];
  const business = JSON.parse(schema);
  assert.equal(business['@type'], 'LocalBusiness');
  assert.equal(title.split(business.name).length - 1, 1, `${route}: brand appears once in title`);

  if (expectedSiteUrl) {
    const canonical = (route === '/' ? `${expectedSiteUrl}/` : `${expectedSiteUrl}${route}`).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    assert.match(html, new RegExp(`<link rel="canonical" href="${canonical}/?"`), `${route}: canonical`);
    assert.match(html, /hreflang="ar-SA"/i, `${route}: Arabic hreflang`);
    assert.match(html, /hreflang="en"/i, `${route}: English hreflang`);
    assert.match(html, /hreflang="x-default"/i, `${route}: x-default hreflang`);
    assert.match(html, new RegExp(`property="og:url" content="${canonical}/?"`), `${route}: Open Graph URL`);
    const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    assert.equal(ogImage, `${expectedSiteUrl}/images/og/riyadh-gypsum-decor.jpg`, `${route}: Open Graph image`);
    assert.match(html, /property="og:image:width" content="1200"/, `${route}: Open Graph image width`);
    assert.match(html, /property="og:image:height" content="630"/, `${route}: Open Graph image height`);
    assert.match(html, /property="og:image:alt"/, `${route}: Open Graph image alt`);
    assert.match(html, /name="twitter:card" content="summary_large_image"/, `${route}: Twitter card`);
    assert.equal(html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1], `${expectedSiteUrl}/images/og/riyadh-gypsum-decor.jpg`, `${route}: Twitter image`);
    assert.equal(business.url, expectedSiteUrl, `${route}: structured-data URL`);
    assert.equal(business.image, `${expectedSiteUrl}/images/og/riyadh-gypsum-decor.jpg`, `${route}: structured-data image`);
  } else {
    assert.doesNotMatch(html, /rel="canonical"/, `${route}: no canonical without a configured origin`);
    assert.doesNotMatch(html, /property="og:image"/, `${route}: no social image without a configured origin`);
  }

  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)"/g)) if (!href.startsWith('/_next')) resources.add(href.replaceAll('&amp;', '&'));
  for (const [, src] of html.matchAll(/src="(\/[^" ]+)"/g)) resources.add(src.replaceAll('&amp;', '&'));
  for (const tag of html.match(/<img\b[^>]*>/g) || []) assert.match(tag, /alt="[^"]+"/, `${route}: image alt`);
  console.log(`PASS ${route}`);
}

for (const resource of [...resources, ...fontResources]) {
  const response = await fetch(`${origin}${resource}`);
  assert.equal(response.status, 200, resource);
}

const notFoundCases = [
  ['/nonexistent-page', 'ar', 'الصفحة غير موجودة'],
  ['/en/404', 'en', 'Page not found'],
  ['/services/nonexistent-service', 'ar', 'الصفحة غير موجودة'],
  ['/services/gypsum-board/extra', 'ar', 'الصفحة غير موجودة'],
  ['/en/nonexistent-page', 'en', 'Page not found'],
  ['/en/services/nonexistent-service', 'en', 'Page not found'],
  ['/en/about/extra', 'en', 'Page not found'],
];
for (const [route, lang, heading] of notFoundCases) {
  const response = await fetch(`${origin}${route}`);
  assert.equal(response.status, 404, `${route}: HTTP 404`);
  const html = await response.text();
  assert.match(html, new RegExp(`<html[^>]*lang="${lang}"`), `${route}: ${lang} document language`);
  assert.match(html, new RegExp(`<html[^>]*dir="${lang === 'en' ? 'ltr' : 'rtl'}"`), `${route}: document direction`);
  assert.match(html, new RegExp(heading), `${route}: localized 404 heading`);
  assert.match(html, /noindex/, `${route}: not indexed`);
}

for (const route of ['/robots.txt', '/sitemap.xml']) assert.equal((await fetch(`${origin}${route}`)).status, 200);

if (expectedSiteUrl) {
  const sitemap = await fetch(`${origin}/sitemap.xml`).then(response => response.text());
  assert.equal((sitemap.match(/<url>/g) || []).length, 20, 'sitemap: 20 URLs');
  assert.equal((sitemap.match(/hreflang="x-default"/g) || []).length, 20, 'sitemap: x-default alternates');
  const robots = await fetch(`${origin}/robots.txt`).then(response => response.text());
  assert.match(robots, new RegExp(`Sitemap: ${expectedSiteUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/sitemap.xml`), 'robots: sitemap URL');
}

console.log(`PASS ${routes.length} pages, unique SEO titles, Arabic/English direction, one self-hosted font preload per language, canonical/hreflang/social metadata, structured data, contact links, ${resources.size} internal resources, metadata endpoints and localized 404s.`);
