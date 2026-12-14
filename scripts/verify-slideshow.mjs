import assert from 'node:assert/strict';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(join(process.env.PLAYWRIGHT_MODULE,'index.mjs')).href : 'playwright');
const origin=process.env.SITE_TEST_URL||'http://localhost:3000';
let scenarios=0;
const requestedEngines=process.env.VERIFY_ENGINES?.split(',').map(name=>name.trim()).filter(Boolean);
const engines=[['chromium',chromium],['webkit',webkit]].filter(([name])=>!requestedEngines||requestedEngines.includes(name));
for(const [name,engine] of engines) {
  const browser=await engine.launch(name==='chromium'?{channel:'chrome'}:{});
  try {
    for(const locale of ['ar','en']) {
      const page=await browser.newPage({viewport:{width:390,height:900},reducedMotion:'no-preference'});
      const errors=[];
      page.on('pageerror',error=>errors.push(error.message));
      await page.clock.install();
      await page.goto(origin+(locale==='en'?'/en':'/'),{waitUntil:'networkidle'});
      await page.evaluate(()=>document.fonts.ready);
      const slider=page.locator('.hero-slideshow');
      await page.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.playing==='true');
      assert.equal(await page.locator('.hero-art .image-label').count(),0,'Hero badge removed');
      assert.equal(await page.locator('.hero-slider-dot').count(),4);
      if(locale==='en') assert.match(await page.locator('h1').evaluate(e=>getComputedStyle(e).fontFamily),/Arial/);
      assert.equal(await slider.getAttribute('data-slide'),'0');
      await page.clock.runFor(8200);
      await page.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.slide==='1');
      const motion=await page.locator('.hero-slide--previous').evaluate(element=>{
        const animation=element.getAnimations()[0];
        animation.pause();animation.currentTime=550;
        return new DOMMatrix(getComputedStyle(element).transform).m41;
      });
      assert.ok(motion>0,'Outgoing picture moves physically right');
      const pause=page.locator('.hero-slider-pause');
      await pause.click();
      assert.equal(await slider.getAttribute('data-playing'),'false');
      await page.clock.runFor(16000);
      assert.equal(await slider.getAttribute('data-slide'),'1','Pause holds selected image');
      for(const index of [2,3,0,3]) {
        await page.locator('.hero-slider-dot').nth(index).click();
        await page.waitForFunction(expected=>document.querySelector('.hero-slideshow').dataset.slide===String(expected),index);
        assert.equal(await page.locator('.hero-slider-dot').nth(index).getAttribute('aria-pressed'),'true');
        await page.locator('.hero-slide--active img').evaluate(e=>e.decode());
        assert.ok(await page.locator('.hero-slide--active img').evaluate(e=>e.complete&&e.naturalWidth>0),'Selected image loaded');
        assert.match(await page.locator('.hero-slide--active img').evaluate(e=>e.currentSrc),/-mobile/,'Phone uses its portrait crop');
      }
      await pause.click();
      await page.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.playing==='true');
      await page.clock.runFor(8200);
      await page.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.slide==='0');
      // Selecting or focusing a dot must never silently turn autoplay off.
      await page.locator('.hero-slider-dot').nth(2).click();
      await page.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.slide==='2');
      assert.equal(await slider.getAttribute('data-playing'),'true','Image selection keeps autoplay running');
      await page.clock.runFor(8200);
      await page.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.slide==='3');
      await page.locator('.hero-slider-dot').nth(1).focus();
      assert.equal(await slider.getAttribute('data-playing'),'true','Dot focus keeps autoplay running');
      await page.clock.runFor(8200);
      await page.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.slide==='0');
      assert.deepEqual(errors,[]);
      await page.close();
      scenarios++;

      const reduced=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
      await reduced.clock.install();
      await reduced.goto(origin+(locale==='en'?'/en':'/'),{waitUntil:'networkidle'});
      assert.equal(await reduced.locator('.hero-slider-pause').isDisabled(),false);
      await reduced.clock.runFor(8200);
      await reduced.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.slide==='1');
      assert.equal(await reduced.locator('.hero-slide--active').evaluate(e=>getComputedStyle(e).animationName),'none');
      await reduced.locator('.hero-slider-pause').click();
      await reduced.clock.runFor(16000);
      assert.equal(await reduced.locator('.hero-slideshow').getAttribute('data-slide'),'1','Reduced motion retains a working pause control');
      await reduced.locator('.hero-slider-pause').click();
      await reduced.clock.runFor(8200);
      await reduced.waitForFunction(()=>document.querySelector('.hero-slideshow').dataset.slide==='2');
      await reduced.close();
      scenarios++;
    }
  } finally {await browser.close();}
}
console.log(`PASS ${scenarios} ${engines.map(([name])=>name).join(' + ')} scenarios: both languages, autoplay, rightward motion, pause, image selection, wraparound, reduced motion, original fonts and no hero badge.`);
