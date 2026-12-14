// Run with Playwright installed, or set PLAYWRIGHT_MODULE to an existing installation.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
const { chromium, webkit, devices } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(join(process.env.PLAYWRIGHT_MODULE, 'index.mjs')).href : 'playwright');
const origin = process.env.SITE_TEST_URL || 'http://localhost:3000';
const output = process.env.RESPONSIVE_OUTPUT || join(tmpdir(), 'riyadh-responsive');
const baseRoutes = ['/', '/about', '/services', '/gallery', '/contact', '/services/gypsum-board', '/services/interior-exterior-painting', '/services/homes-villas', '/services/ceiling-design', '/services/wall-decoration'];
const routes = [...baseRoutes, ...baseRoutes.map(path => `/en${path === '/' ? '' : path}`)];
const sizes = [[320,568],[375,667],[390,844],[430,932],[600,800],[768,1024],[820,1180],[844,390],[932,430],[1024,768],[1280,800],[1440,900],[1920,1080]];
const normalizePath = value => value.length > 1 ? value.replace(/\/+$/, '') : value;
const samePath = (url, pathname) => normalizePath(new URL(url).pathname) === normalizePath(pathname);
mkdirSync(output, { recursive: true });
(async () => {
  const failures = [], errors = [];
  const requestedEngines = process.env.VERIFY_ENGINES?.split(',').map(name => name.trim()).filter(Boolean);
  const engines = [['chromium', chromium], ['webkit', webkit]].filter(([name]) => !requestedEngines || requestedEngines.includes(name));
  let checks = 0;
  for (const [name, engine] of engines) {
    const browser = await engine.launch(name === 'chromium' ? { channel:'chrome' } : {});
    try {
      for (const [width,height] of sizes) {
        const mobile = width < 1024;
        const context = await browser.newContext({ ...(mobile ? devices['iPhone 13'] : {}), viewport:{width,height}, deviceScaleFactor:1, reducedMotion:'reduce' });
        for (const route of routes) {
          const prefix = route === '/en' || route.startsWith('/en/') ? '/en' : '';
          const localRoute = route.slice(prefix.length) || '/';
          const page = await context.newPage();
          page.on('pageerror', error => errors.push(`${name} ${width} ${page.url()}: ${error.message}`));
          await page.goto(origin + route, { waitUntil:'networkidle' });
          await page.evaluate(() => document.fonts.ready);
          const issues = await page.evaluate(expectedWidth => {
            const issues = [];
            if (innerWidth > expectedWidth + 1) issues.push(`viewport expanded: ${innerWidth}/${expectedWidth}`);
            if (document.documentElement.scrollWidth > innerWidth + 1) issues.push(`horizontal overflow: ${document.documentElement.scrollWidth}/${innerWidth}`);
            const visible = el => el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
            const header = [...document.querySelectorAll('.header-inner a, .menu-toggle')].filter(visible);
            for (let i=0;i<header.length;i++) {
              const a=header[i].getBoundingClientRect();
              if (a.left < -1 || a.right > innerWidth+1) issues.push(`header outside viewport: ${header[i].className}`);
              for (let j=i+1;j<header.length;j++) {
                const b=header[j].getBoundingClientRect();
                if (Math.min(a.right,b.right)>Math.max(a.left,b.left)+1 && Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+1) issues.push('overlapping header controls');
              }
            }
            if (matchMedia('(pointer: coarse)').matches) {
              for (const el of document.querySelectorAll('.menu-toggle,.header-contact,.language-toggle,.button,.filters button,.floating-contact')) {
                if (!visible(el)) continue;
                const r=el.getBoundingClientRect();
                if (r.width<44 || r.height<44) issues.push(`small touch target: ${el.className || el.textContent} (${Math.round(r.width)}x${Math.round(r.height)})`);
              }
            }
            const overflowing = [...document.querySelectorAll('h1,h2,h3,p,.hero-note,.brand,.contact-methods bdi')].filter(visible).filter(el => el.scrollWidth > el.clientWidth+2 && el.clientWidth > 0);
            for (const el of overflowing) issues.push(`clipped text: ${el.className || el.tagName}`);
            return issues;
          }, width);
          if (issues.length) failures.push({browser:name,width,height,route,issues});
          checks++;
          if ([375,390,768,1440].includes(width) && ['/','/gallery','/contact'].includes(localRoute)) {
            await page.locator('img').evaluateAll(images => images.forEach(image => image.loading='eager'));
            await page.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode().catch(() => {}))));
            await page.screenshot({path:join(output,`${name}${prefix ? '-en' : ''}-${width}-${localRoute.slice(1)||'home'}.png`), fullPage:true});
          }
          if (localRoute === '/' && [375,768,844,1440].includes(width)) {
            const toggle=page.locator('.menu-toggle');
            if (await toggle.isVisible()) {
              await toggle.click();
              if (await toggle.getAttribute('aria-expanded') !== 'true' || !await page.locator('.mobile-nav').isVisible()) failures.push({browser:name,width,route,issues:['menu did not open']});
              const contactPath = `${prefix}/contact`;
              await page.locator(`.mobile-nav a[href="${contactPath}"], .mobile-nav a[href="${contactPath}/"]`).click();
              await page.waitForURL(url => samePath(url, contactPath));
              if (await page.locator('.mobile-nav').count()) failures.push({browser:name,width,route,issues:['menu did not close after navigation']});
              await toggle.click();
              const homePath = prefix || '/';
              await page.locator(`.mobile-nav a[href="${homePath}"], .mobile-nav a[href="${homePath}/"]`).click();
              await page.waitForURL(url => samePath(url, homePath));
            }
            const faq=page.locator('.faq-list details').first();
            await faq.locator('summary').click();
            if (!await faq.getAttribute('open').then(v=>v!==null)) failures.push({browser:name,width,route,issues:['FAQ did not open']});
          }
          if (localRoute === '/gallery' && [375,1440].includes(width)) {
            const total=await page.locator('.gallery-grid figure').count();
            const filter=page.locator('.filters button').nth(1);
            await filter.click();
            const count=await page.locator('.gallery-grid figure').count();
            if (await filter.getAttribute('aria-pressed') !== 'true' || count === 0 || count >= total) failures.push({browser:name,width,route,issues:['gallery filter did not apply']});
          }
          await page.waitForLoadState('networkidle');
          await page.close();
        }
        await context.close();
      }
    } finally { await browser.close(); }
    console.log(`Finished ${name}`);
  }
  const report={checks,failures,errors:[...new Set(errors)],output};
  writeFileSync(join(output,'report.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify({checks,failedChecks:failures.length,issues:[...new Set(failures.flatMap(f=>f.issues))],errors:report.errors,output},null,2));
  process.exitCode=failures.length || errors.length ? 1 : 0;
})().catch(error=>{console.error(error);process.exitCode=1;});
