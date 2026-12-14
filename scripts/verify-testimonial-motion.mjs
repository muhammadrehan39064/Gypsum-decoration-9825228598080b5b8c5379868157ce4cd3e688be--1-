import assert from 'node:assert/strict';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(join(process.env.PLAYWRIGHT_MODULE, 'index.mjs')).href : 'playwright');
const origin = process.env.SITE_TEST_URL || 'http://localhost:3000';
let scenarios = 0;
const requestedEngines = process.env.VERIFY_ENGINES?.split(',').map(name => name.trim()).filter(Boolean);
const engines = [['chrome', chromium], ['webkit', webkit]].filter(([name]) => !requestedEngines || requestedEngines.includes(name) || (name === 'chrome' && requestedEngines.includes('chromium')));
for (const [name, engine] of engines) {
  const browser = await engine.launch(name === 'chrome' ? { channel: 'chrome' } : {});
  try {
    for (const locale of ['ar', 'en']) for (const width of [320, 390, 820, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 1100 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.clock.install();
      await page.goto(origin + (locale === 'en' ? '/en' : '/'), { waitUntil: 'networkidle' });
      const motion = page.locator('.testimonial-motion');
      const rows = motion.locator('.testimonial-viewport');
      const positions = () => rows.evaluateAll(elements => elements.map(element => element.scrollLeft));
      assert.equal(await rows.count(), 1, 'Only one testimonial row is rendered');
      assert.deepEqual(await rows.evaluateAll(elements => elements.map(element => getComputedStyle(element).display)), ['flex'], 'Carousel stylesheet must load with its markup');
      assert.ok(await motion.locator('.testimonial-toggle').evaluate(element => {
        const style = getComputedStyle(element);
        return style.display.includes('flex') && parseFloat(style.minHeight) >= 44;
      }), 'Pause button has its component styles');
      for (const row of await rows.all()) {
        const tops = await row.locator('.testimonial-card').evaluateAll(cards => cards.map(card => card.getBoundingClientRect().top));
        assert.ok(Math.max(...tops) - Math.min(...tops) < 1, 'Cards stay in one horizontal row');
      }
      assert.equal(await motion.locator('.testimonial-card').count(), 12);
      assert.equal(await page.locator('.testimonial-more').count(), 0);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await motion.scrollIntoViewIfNeeded();
      await page.mouse.move(0, 0);
      await page.waitForFunction(() => document.querySelector('.testimonial-viewport').scrollLeft > 0);
      const initial = await positions();
      assert.ok(initial[0] > 0, 'The first row starts at its right edge');
      const fullCards = () => rows.first().evaluate(row => {
        const bounds = row.getBoundingClientRect();
        return Array.from(row.querySelectorAll('.testimonial-card')).filter(card => {
          const rect = card.getBoundingClientRect();
          return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1;
        }).length;
      });
      assert.equal(await fullCards(), width > 1000 ? 3 : width > 600 ? 2 : 1, 'Resting view shows whole cards');
      await page.clock.runFor(4500);
      await page.waitForFunction(start => {
        const rows = document.querySelectorAll('.testimonial-viewport');
        return rows[0].scrollLeft < start[0] - 100;
      }, initial);
      assert.equal(await fullCards(), width > 1000 ? 3 : width > 600 ? 2 : 1, 'Automatic movement stops on whole cards');

      const toggle = motion.locator('.testimonial-toggle');
      await toggle.click();
      const paused = await positions();
      await page.clock.runFor(9000);
      assert.deepEqual(await positions(), paused, 'Explicit pause holds the row');
      await toggle.click();
      let previous = await positions();
      let reversedRight = false;
      for (let step = 0; step < 12; step++) {
        await page.clock.runFor(4000);
        const current = await positions();
        reversedRight ||= current[0] > previous[0] + 50;
        previous = current;
      }
      assert.ok(reversedRight, 'The row reverses at the edge');

      await rows.first().hover();
      const hovered = await positions();
      await page.clock.runFor(9000);
      assert.deepEqual(await positions(), hovered, 'Hover pauses the row');
      await page.mouse.move(0, 0);
      await rows.first().focus();
      const focused = await positions();
      await page.clock.runFor(9000);
      assert.deepEqual(await positions(), focused, 'Keyboard focus pauses the row');
      await toggle.focus();
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForFunction(() => document.querySelector('.testimonial-motion').getBoundingClientRect().top > innerHeight);
      await page.waitForTimeout(50);
      const offscreen = await positions();
      await page.clock.runFor(9000);
      assert.deepEqual(await positions(), offscreen, 'Off-screen rows stop advancing');
      assert.deepEqual(errors, []);
      await page.close();
      scenarios++;
      console.log(`PASS ${name} ${locale} ${width}px`);
    }
  } finally { await browser.close(); }
}
console.log(`PASS ${scenarios} testimonial scenarios: one row, whole cards, autoplay, reversal, pause/resume, hover, keyboard focus, off-screen pause, both languages and phone/tablet/desktop sizes in ${engines.map(([name]) => name).join(' + ')}.`);
