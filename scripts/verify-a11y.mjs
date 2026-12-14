import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const origin = process.env.SITE_TEST_URL || 'http://localhost:3000';
const output = process.env.AXE_OUTPUT || join(tmpdir(), 'riyadh-a11y');
const baseRoutes = ['/', '/about', '/services', '/gallery', '/contact', '/services/gypsum-board', '/services/interior-exterior-painting', '/services/homes-villas', '/services/ceiling-design', '/services/wall-decoration'];
const routes = [...baseRoutes, ...baseRoutes.map(path => `/en${path === '/' ? '' : path}`)];
const widths = [390, 1440];
mkdirSync(output, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' });
const violations = [];
let scans = 0;

async function scan(page, label) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  scans++;
  if (results.violations.length) {
    violations.push({
      label,
      violations: results.violations.map(violation => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.map(node => ({ target: node.target, summary: node.failureSummary })),
      })),
    });
  }
}

try {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: width < 600 ? 1000 : 900 }, reducedMotion: 'reduce' });
    for (const route of routes) {
      const page = await context.newPage();
      await page.goto(origin + route, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await scan(page, `${route} @${width}`);

      if (route === '/' && width === 390) {
        await page.locator('.menu-toggle').click();
        await scan(page, `${route} menu open @${width}`);
      }
      if (route === '/' && width === 1440) {
        await page.locator('.faq-list summary').first().click();
        await scan(page, `${route} FAQ open @${width}`);
      }
      if (route === '/gallery') {
        await page.locator('.filters button').nth(1).click();
        await scan(page, `${route} filter active @${width}`);
      }
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
}

const report = { scans, violations };
writeFileSync(join(output, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ scans, violationGroups: violations.length, output }, null, 2));
if (violations.length) {
  console.log(JSON.stringify(violations, null, 2));
  process.exitCode = 1;
}
