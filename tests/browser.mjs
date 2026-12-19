// Run against a local production preview. Set ENGINE to firefox or webkit
// after installing the corresponding Playwright browser.
import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import { stops } from '../src/story.js';
const engine = process.env.ENGINE || 'chrome';
const browser = await { chrome: chromium, chromium, firefox, webkit }[engine].launch(
  engine === 'chrome' ? { channel: 'chrome' } : {},
);
const url = 'http://localhost:4321/';
try {
  for (const width of [390, 768, 1440]) {
    const viewport = { width, height: width === 390 ? 844 : 900 };
    const page = await browser.newPage({ viewport, hasTouch: width === 390 });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    page.setDefaultTimeout(4500);
    let release;
    if (width === 390) {
      const delayed = new Promise((resolve) => {
        release = resolve;
      });
      await page.route('**/cyclist-*.webp', async (route) => {
        await delayed;
        await route.continue();
      });
    }
    await page.goto(url + '?season=easter#devices', { waitUntil: 'domcontentloaded' });
    const active = async (slug) => page.locator('#' + slug + '.active').waitFor();
    await active('devices');
    if (width === 390) {
      const rider = () => page.locator('canvas').evaluate((canvas) => canvas.toDataURL());
      await page.waitForTimeout(300);
      const placeholder = await rider();
      release();
      await page.waitForFunction(() =>
        ['.helmet', '.jacket'].every((s) => document.querySelector(s).naturalWidth > 0),
      );
      await page.waitForFunction(
        (blank) => document.querySelector('canvas').toDataURL() !== blank,
        placeholder,
      );
      const initial = await rider();
      await page.evaluate(() => scrollBy(0, 810));
      await active('company');
      await page.evaluate(() => scrollBy(0, -810));
      await active('devices');
      assert.ok(initial !== (await rider()), 'The bike should turn after a large reverse flick');
    }
    for (const slug of ['devices', 'hooks', 'tests', 'puzzible']) {
      await page.click('#map');
      await page.click('#desktop [href="#' + slug + '"]');
      await active(slug);
      await page.click('.active .side');
      await page.locator('dialog[open] button:not(form button)').first().click();
      await page.keyboard.press('Escape');
      await page.waitForSelector('.active .side:focus');
      assert.equal(
        await page.evaluate(() => document.activeElement.dataset.side),
        await page.getAttribute('.active .side', 'data-side'),
      );
    }
    await page.click('#motion');
    assert.equal(await page.locator('.stop:visible').count(), stops.length);
    await page.evaluate(() => scrollBy(0, 100));
    const y = await page.evaluate(() => scrollY);
    await page.setViewportSize({ ...viewport, height: viewport.height - 55 });
    await page.waitForTimeout(150);
    assert.ok(Math.abs(y - (await page.evaluate(() => scrollY))) < 2, 'resize moved reader');
    await page.click('#motion');
    await active('puzzible');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForSelector('#city:not([data-paced])');
    await page.click('#puzzible .steps a:last-child');
    await page.waitForSelector('#desktop a[aria-current][href="#lamps"]', { state: 'attached' });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await active('lamps');
    await page.click('#map');
    await page.click('#desktop [href="#school"]');
    for (const s of stops) {
      await active(s.slug);
      await page.focus('.active .steps a:last-child');
      await page.keyboard.press('Enter');
    }
    assert.equal(new URL(page.url()).hash, '#arrival');
    await page.focus('#arrival .cta');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.brand:focus');
    assert.ok((await page.evaluate(() => scrollY)) < 10, 'Replay did not reach the studio');
    const current = async (slug) =>
      page.waitForSelector('#desktop a[aria-current][href="#' + slug + '"]', { state: 'attached' });
    await current('home');
    await page.click('.intro a[href="#arrival"]');
    await current('arrival');
    assert.equal(await page.locator('#skyline .lit').count(), 0);
    await page.focus('#arrival .cta');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.brand:focus');
    await page.keyboard.press('Tab');
    // WebKit's default Tab order skips links and buttons. In that case
    // the first eligible element is the school chapter's disclosure.
    const first = await page.evaluate(() =>
      document.activeElement.matches('.mast *, #hero *, #school summary'),
    );
    assert.ok(
      first,
      'Replay focus: ' +
        (await page.evaluate(() => [
          scrollY,
          document.activeElement.tagName,
          document.activeElement.closest('article')?.id,
        ])),
    );
    assert.deepEqual(errors, []);
    console.log(engine, width, 'route, detours, resize, keyboard and reduced motion passed');
    await page.close();
  }
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto(url);
  assert.equal(await page.locator('.stop:visible').count(), stops.length);
  console.log('Full reading route available without scripts');
} finally {
  await browser.close();
}
