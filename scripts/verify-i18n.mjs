// Requires Playwright, or PLAYWRIGHT_MODULE pointing to an external installation.
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(join(process.env.PLAYWRIGHT_MODULE,'index.mjs')).href : 'playwright');
const origin=process.env.SITE_TEST_URL||'http://localhost:3000';
const output=join(tmpdir(),'riyadh-i18n');
mkdirSync(output,{recursive:true});
const routes=['/','/about','/services','/gallery','/contact','/services/gypsum-board','/services/interior-exterior-painting','/services/homes-villas','/services/ceiling-design','/services/wall-decoration'];
const widths=[320,375,390,430,600,768,820,844,932,1000,1001,1024,1280,1440,1920];
const errors=[], failures=[];
const requestedEngines=process.env.VERIFY_ENGINES?.split(',').map(name=>name.trim()).filter(Boolean);
const engines=[['chromium',chromium],['webkit',webkit]].filter(([name])=>!requestedEngines||requestedEngines.includes(name));
let checks=0;
const normalizePath=value=>value.length>1?value.replace(/\/+$/,''):value;
const samePath=(url,pathname)=>normalizePath(new URL(url).pathname)===normalizePath(pathname);
for(const [name,engine] of engines) {
  const browser=await engine.launch(name==='chromium'?{channel:'chrome'}:{});
  try {
    // An English browser still receives Arabic at the default URL.
    const context=await browser.newContext({locale:'en-US',hasTouch:true});
    for(const locale of ['ar','en']) for(const route of routes) {
      const path=locale==='en'?`/en${route==='/'?'':route}`:route;
      const page=await context.newPage();
      page.on('pageerror',e=>errors.push(`${name} ${path}: ${e.message}`));
      await page.goto(origin+path,{waitUntil:'networkidle'});
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('html').getAttribute('lang'),locale,path);
      assert.equal(await page.locator('html').getAttribute('dir'),locale==='en'?'ltr':'rtl',path);
      const switchPath=locale==='en'?route:`/en${route==='/'?'':route}`;
      assert.equal(normalizePath(await page.locator('.language-toggle').getAttribute('href')),normalizePath(switchPath),path);
      if(locale==='en') assert.equal(await page.evaluate(()=>/[\u0600-\u06ff]/.test(document.body.innerText.replace(document.querySelector('.language-toggle').innerText,''))),false,`${path}: untranslated copy`);
      for(const width of widths) {
        await page.setViewportSize({width,height:width===844||width===932?430:900});
        const issues=await page.evaluate(expected=>{
          const issues=[];
          if(innerWidth>expected+1||document.documentElement.scrollWidth>expected+1) issues.push('page overflow');
          const controls=[...document.querySelectorAll('.header-inner a,.menu-toggle')].filter(e=>e.getClientRects().length);
          for(let i=0;i<controls.length;i++) {
            const a=controls[i].getBoundingClientRect();
            if(a.left< -1||a.right>innerWidth+1)issues.push('header outside viewport');
            for(let j=i+1;j<controls.length;j++) {
              const b=controls[j].getBoundingClientRect();
              if(Math.min(a.right,b.right)>Math.max(a.left,b.left)+1)issues.push('header overlap');
            }
          }
          const toggle=document.querySelector('.language-toggle').getBoundingClientRect();
          if(toggle.height<44||toggle.width<44)issues.push('language touch target');
          for(const el of document.querySelectorAll('h1,h2,h3,p,.hero-note'))if(el.clientWidth&&el.scrollWidth>el.clientWidth+2)issues.push('text overflow');
          return [...new Set(issues)];
        },width);
        checks++;
        if(issues.length)failures.push({name,path,width,issues});
      }
      if(locale==='en'&&['/','/contact','/gallery'].includes(route)) {
        for(const width of [390,1440]) {
          await page.setViewportSize({width,height:900});
          await page.locator('img').evaluateAll(images=>images.forEach(image=>image.loading='eager'));
          await page.locator('img').evaluateAll(images=>Promise.all(images.map(image=>image.decode().catch(()=>{}))));
          await page.screenshot({path:join(output,`${name}-${width}-${route.slice(1)||'home'}.png`),fullPage:true});
        }
      }
      await page.setViewportSize({width:390,height:844});
      if(route==='/') {
        await page.locator('.faq-list summary').first().click();
        assert.notEqual(await page.locator('.faq-list details').first().getAttribute('open'),null);
        await page.locator('.menu-toggle').click();
        const contactPath=locale==='en'?'/en/contact':'/contact';
        await page.locator(`.mobile-nav a[href="${contactPath}"], .mobile-nav a[href="${contactPath}/"]`).click();
        await page.waitForURL(url=>samePath(url,contactPath));
        assert.equal(await page.locator('.mobile-nav').count(),0);
      }
      if(route==='/gallery') {
        await page.locator('.filters button').nth(2).click();
        assert.equal(await page.locator('.gallery-grid figure').count(),2);
      }
      // Follow the real language link; both content and document direction must change.
      const target=await page.locator('.language-toggle').getAttribute('href');
      await page.locator('.language-toggle').click();
      await page.waitForURL(url=>samePath(url,target));
      assert.equal(await page.locator('html').getAttribute('lang'),locale==='en'?'ar':'en');
      await page.close();
    }
    await context.close();
  } finally {await browser.close();}
}
writeFileSync(join(output,'report.json'),JSON.stringify({checks,failures,errors},null,2));
console.log(JSON.stringify({checks,failures,errors,output},null,2));
process.exitCode=failures.length||errors.length?1:0;
