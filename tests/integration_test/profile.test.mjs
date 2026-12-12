import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { profile } from '../../frontend/src/profile.js';

const requireFrontend = createRequire(new URL('../../frontend/package.json', import.meta.url));
const { chromium } = requireFrontend('playwright');
const { createServer, preview } = await import(pathToFileURL(requireFrontend.resolve('vite')));
const frontendRoot = fileURLToPath(new URL('../../frontend', import.meta.url));
const evidence = new URL('../../.local-check/profile/', import.meta.url);
const prototypeURL = new URL('../../designs/UI/profile.html', import.meta.url).href;
const overview = 'I develop software for chip platforms, from configuring ARM interrupts in bootloaders to building C++ tools for Network-on-Chip development on Linux. In both areas, I use structured debugging and automated tests to diagnose issues and verify fixes.';

async function checkContent(page) {
  await page.getByRole('heading', { level: 1, name: 'Huynh Tuan Kiet' }).waitFor();
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('.intro').innerText(), overview);
  assert.equal(await page.locator('.section-head').first().innerText(), 'Experience');
  const body = await page.locator('body').innerText();
  assert.doesNotMatch(body, /This portfolio: React \+ NestJS|2024\s*[—–-]\s*Present|Preview only|Replay intro|sample content/i);
  assert.deepEqual(await page.locator('.period').allTextContents().then((items) => items.map((text) => text.replace(/\s+/g, ' ').trim())), [
    'May 2026 — Present', 'Jun 2024 — May 2026',
  ]);
  assert.deepEqual(await page.locator('.entry h3').allTextContents(), ['Embedded Software Engineer', 'C++ Developer']);
  for (const [index, entry] of profile.experience.entries()) {
    const card = page.locator('.entry').nth(index);
    assert.equal(await card.locator('.organization').innerText(), entry.organization);
    assert.equal(await card.locator('.highlight').innerText(), entry.contributions[0]);
    assert.deepEqual(await card.locator('.details-body li').allTextContents(), entry.contributions.slice(1));
    assert.match(await card.locator('.details-body').textContent(), new RegExp(entry.project.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
  assert.deepEqual(await page.locator('.skill-list li').allTextContents(), profile.skillGroups.flatMap((group) => group.skills));
  assert.equal(await page.locator('details').count(), 7);
  assert.equal(await page.locator('details[open]').count(), 0);
  assert.equal(await page.getByRole('navigation', { name: 'Primary' }).count(), 1);
  assert.equal(await page.locator('a[href="/projects"], a[download], .contacts-list:not([hidden]), .avatar img:not([hidden])').count(), 0);
}

async function measure(page) {
  return page.evaluate(() => {
    const rect = (element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x, y, width, height };
    };
    return {
      width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
      hero: [...document.querySelector('.hero-top').children].map(rect),
      columns: [...document.querySelector('.content-grid').children].map(rect),
      targets: [...document.querySelectorAll('.brand, .primary-nav a, .hero-action, summary, .motion-toggle:not([hidden])')].map(rect),
    };
  });
}

test('chip/web profile: synchronized content, responsive layout, interaction and configuration', { timeout: 90000 }, async (t) => {
  await mkdir(evidence, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());
  const report = { browser: browser.version(), layouts: [], keyboard: [], configuration: {}, limitations: [
    'Screen reader and native OS text-only settings remain unverified.',
    'Actual portrait/contact destinations were not supplied; fixtures use example.com and an abstract SVG.',
    'Project navigation and AC1 project entry remain pending.',
  ] };

  for (const mode of ['development', 'preview']) {
    await t.test(mode, async (t) => {
      const options = { root: frontendRoot, server: { port: 0 }, preview: { port: 0 } };
      const server = mode === 'development' ? await createServer(options) : await preview(options);
      t.after(() => server.close());
      if (mode === 'development') await server.listen();
      const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
      const page = await browser.newPage();
      t.after(() => page.close());
      page.setDefaultTimeout(10000);
      const errors = [];
      const apiRequests = [];
      await page.addInitScript(() => {
        window.profileAnimationDurations = [];
        const original = Element.prototype.animate;
        Element.prototype.animate = function (frames, options) {
          window.profileAnimationDurations.push(options?.duration);
          return original.call(this, frames, options);
        };
      });
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('request', (request) => { if (new URL(request.url()).pathname.startsWith('/api/')) apiRequests.push(request.url()); });
      await page.route('**/api/**', (route) => route.abort());
      await page.goto(origin);
      await checkContent(page);
      assert.equal(await page.evaluate(() => document.activeElement.tagName), 'BODY');

      const prototype = await browser.newPage({ reducedMotion: 'reduce' });
      t.after(() => prototype.close());
      await prototype.goto(prototypeURL);
      await checkContent(prototype);
      // Compare actual React/prototype geometry after the same content edits.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      // React applies matchMedia changes asynchronously; measure the reduced state.
      await page.locator('.motion-toggle').waitFor({ state: 'hidden' });
      for (const [width, height] of [[360, 800], [768, 1024], [1440, 1000]]) {
        await page.setViewportSize({ width, height });
        await prototype.setViewportSize({ width, height });
        for (const scale of [100, 200]) {
          for (const target of [page, prototype]) await target.evaluate((value) => { document.documentElement.style.fontSize = `${value}%`; }, scale);
          const layout = await measure(page);
          const reference = await measure(prototype);
          assert.equal(layout.scrollWidth, width);
          assert.deepEqual(layout.hero, reference.hero, 'Hero matches the revised prototype');
          assert.deepEqual(layout.columns, reference.columns, 'Experience/toolkit match the revised prototype');
          assert.ok(layout.targets.every((rect) => rect.width >= 44 && rect.height >= 44));
          if (width === 1440) {
            assert.equal(layout.columns[0].y, layout.columns[1].y);
            assert.ok(Math.abs(layout.columns[0].width / layout.columns[1].width - 1.65) < .02);
          } else assert.ok(layout.columns[0].y < layout.columns[1].y);
          report.layouts.push({ mode, scale, ...layout });
          if (mode === 'preview') await page.screenshot({ path: fileURLToPath(new URL(`react-${width}-${scale}.png`, evidence)), fullPage: true });
          await page.locator('details').evaluateAll((items) => items.forEach((item) => { item.open = true; }));
          assert.equal(await page.locator('.skill-list li').count(), 32);
          assert.equal(await page.locator('.highlight, .role-details li').count(), 11);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
          const aligned = await page.locator('.skill-list').evaluateAll((lists) => lists.every((list) => {
            const first = list.firstElementChild.getBoundingClientRect();
            return [...list.children].every((item) => {
              const box = item.getBoundingClientRect();
              const style = getComputedStyle(item);
              return style.marginTop === '0px' && style.borderTopWidth === '1px' &&
                (Math.abs(box.y - first.y) > 1 || Math.abs(box.height - first.height) < 1);
            });
          }));
          assert.ok(aligned, 'C / ARM GIC / UART / Cantata align with their row peers');
          if (mode === 'preview' && scale === 100) await page.screenshot({ path: fileURLToPath(new URL(`react-expanded-${width}.png`, evidence)), fullPage: true });
          await page.locator('details').evaluateAll((items) => items.forEach((item) => { item.open = false; }));
          if (mode === 'preview' && scale === 100) {
            await page.emulateMedia({ reducedMotion: 'no-preference' });
            await page.getByRole('button', { name: 'Pause circuit motion' }).waitFor();
            await page.screenshot({ path: fileURLToPath(new URL(`react-normal-${width}.png`, evidence)), fullPage: true });
            await page.emulateMedia({ reducedMotion: 'reduce' });
            await page.locator('.motion-toggle').waitFor({ state: 'hidden' });
          }
        }
      }

      await page.setViewportSize({ width: 360, height: 800 });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto(origin);
      await page.locator('h1').waitFor();
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
      assert.ok((await page.locator('.skip').boundingBox()).y >= 0);
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'main');

      await page.goto(origin);
      await page.locator('h1').waitFor();
      const order = ['Skip to content', 'Kiet HuynhChip + web', 'Profile', 'Experience', 'Skills', 'Explore experience ↘', 'Pause circuit motion'];
      for (const name of order) {
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), name);
      }
      await page.keyboard.press('Shift+Tab');
      assert.match(await page.evaluate(() => document.activeElement.textContent), /Explore experience/);
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'experience');
      assert.equal(await page.locator('#experience').evaluate((item) => getComputedStyle(item).outlineWidth), '3px');
      if (mode === 'preview') await page.screenshot({ path: fileURLToPath(new URL('react-keyboard-focus.png', evidence)) });

      for (const summary of await page.locator('summary').all()) {
        await summary.focus();
        const historyLength = await page.evaluate(() => history.length);
        await page.keyboard.press('Enter');
        assert.ok(await summary.evaluate((item) => item.parentElement.open));
        assert.equal(await summary.evaluate((item) => getComputedStyle(item.nextElementSibling).animationDuration), '0.24s');
        await page.keyboard.press('Space');
        assert.equal(await summary.evaluate((item) => item.parentElement.open), false);
        assert.ok(await summary.evaluate((item) => item === document.activeElement));
        assert.equal(await page.evaluate(() => history.length), historyLength);
      }
      await page.getByRole('link', { name: 'Skills', exact: true }).click();
      assert.equal(await page.evaluate(() => document.activeElement.id), 'skills');
      const length = await page.evaluate(() => history.length);
      await page.getByRole('link', { name: 'Skills', exact: true }).click();
      assert.equal(await page.evaluate(() => history.length), length);
      await page.goBack();
      await page.waitForFunction(() => document.activeElement.id === 'experience');
      await page.goForward();
      await page.waitForFunction(() => document.activeElement.id === 'skills');
      await page.reload();
      await page.waitForFunction(() => document.activeElement.id === 'skills');
      await page.getByRole('link', { name: 'Kiet Huynh — introduction' }).click();
      assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
      await page.emulateMedia({ forcedColors: 'active' });
      await page.getByRole('link', { name: 'Experience', exact: true }).click();
      assert.equal(await page.locator('#experience').evaluate((item) => getComputedStyle(item).outlineStyle), 'solid');
      await page.emulateMedia({ forcedColors: 'none' });
      report.keyboard.push({ mode, skip: 'pass', disclosures: 'pass', focus: 'pass', history: 'pass', forcedColors: 'pass' });

      const motionButton = page.getByRole('button', { name: 'Pause circuit motion' });
      await page.goto(origin);
      await page.waitForFunction(() => [...document.querySelectorAll('.signal')].every((item) => item.getAnimations().some((animation) => animation.currentTime > 5100)));
      const timings = await page.locator('.signal').evaluateAll((items) => items.flatMap((item) => item.getAnimations().map((animation) => ({
        duration: animation.effect.getTiming().duration, iterations: animation.effect.getTiming().iterations === Infinity ? 'infinite' : animation.effect.getTiming().iterations,
      }))));
      assert.equal(timings.length, 4);
      assert.ok(timings.every((timing) => timing.duration === 5000 && timing.iterations === 'infinite'));
      await page.locator('.milestone').first().scrollIntoViewIfNeeded();
      await page.waitForFunction(() => window.profileAnimationDurations.includes(420) && window.profileAnimationDurations.includes(560));
      await motionButton.click();
      assert.ok(await page.locator('.signal').evaluateAll((items) => items.every((item) => item.getAnimations().every((animation) => animation.playState === 'paused'))));
      await page.getByRole('button', { name: 'Resume circuit motion' }).click();
      await page.getByRole('button', { name: 'Pause circuit motion' }).focus();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForFunction(() => document.activeElement.classList.contains('hero-action'));
      assert.equal(await page.locator('.motion-toggle:visible').count(), 0);
      assert.equal(await page.evaluate(() => document.getAnimations().filter((animation) => animation.playState === 'running').length), 0);
      await page.reload();
      assert.equal(await page.locator('.motion-toggle:visible').count(), 0);
      if (mode === 'preview') await page.screenshot({ path: fileURLToPath(new URL('react-reduced-motion.png', evidence)), fullPage: true });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.getByRole('button', { name: 'Pause circuit motion' }).waitFor();
      report.motion = { loops: timings, milestoneMs: [420, 560], disclosureMs: 240, pauseResume: 'pass', reducedAtLoadAndLive: 'pass', hiddenControlFocus: 'pass' };
      assert.deepEqual(apiRequests, []);
      assert.deepEqual(errors, []);
      await page.goto(`${origin}/missing`);
      await page.getByRole('heading', { name: 'Not found' }).waitFor();
      await page.getByRole('link', { name: 'Return to profile' }).click();
      await page.getByRole('heading', { level: 1, name: profile.name }).waitFor();

      if (mode === 'development') {
        const source = await readFile(new URL('../../frontend/src/profile.js', import.meta.url), 'utf8');
        const fixture = await browser.newPage();
        t.after(() => fixture.close());
        let avatar = { src: '/avatar-fixture.svg' };
        let contacts = [
          { label: 'Facebook', url: ' https://example.com/facebook ' },
          { label: 'LinkedIn', url: 'https://example.com/linkedin' },
          { label: 'Email', url: 'mailto:kiet@example.com' },
          { label: '<Other platform>', url: 'http://example.com/other' },
          {}, null, { label: 'Missing URL' }, { url: 'https://example.com' },
          { label: 'Empty', url: '' }, { label: 'Relative', url: '/relative' },
          { label: 'Script', url: 'javascript:alert(1)' }, { label: 'Mail', url: 'mailto:' },
        ];
        await fixture.route('**/src/profile.js*', (route) => route.fulfill({ contentType: 'text/javascript', body: source
          .replace("avatar: { src: '' },", `avatar: ${JSON.stringify(avatar)},`)
          .replace('contacts: [],', `contacts: ${JSON.stringify(contacts)},`) }));
        let releaseImage;
        const gate = new Promise((resolve) => { releaseImage = resolve; });
        await fixture.route('**/avatar-fixture.svg', async (route) => {
          await gate;
          await route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="teal"/></svg>' });
        });
        await fixture.goto(origin, { waitUntil: 'domcontentloaded' });
        await fixture.locator('h1').waitFor();
        const before = await fixture.locator('.avatar').boundingBox();
        assert.equal(await fixture.locator('.avatar img:visible').count(), 0);
        releaseImage();
        await fixture.locator('.avatar img:visible').waitFor();
        assert.deepEqual(await fixture.locator('.avatar').boundingBox(), before);
        assert.equal(await fixture.locator('.avatar img').getAttribute('alt'), '');
        for (const width of [360, 1440]) {
          await fixture.setViewportSize({ width, height: 900 });
          for (const scale of [100, 200]) {
            await fixture.evaluate((value) => { document.documentElement.style.fontSize = `${value}%`; }, scale);
            assert.equal(await fixture.evaluate(() => document.documentElement.scrollWidth), width);
          }
          await fixture.evaluate(() => { document.documentElement.style.fontSize = '100%'; });
          await fixture.locator('.eyebrow').evaluate((item) => { item.textContent = 'Contact configuration demo / example.com'; });
          await fixture.screenshot({ path: fileURLToPath(new URL(`react-contact-demo-${width}.png`, evidence)), fullPage: true });
        }
        assert.deepEqual(await fixture.locator('.contacts-list a').allTextContents(), ['Facebook', 'LinkedIn', 'Email', '<Other platform>']);
        assert.equal(await fixture.locator('.contacts-list a').nth(2).getAttribute('href'), 'mailto:kiet@example.com');
        await fixture.getByRole('link', { name: 'Skills', exact: true }).focus();
        for (const name of ['Facebook', 'LinkedIn', 'Email', '<Other platform>']) {
          await fixture.keyboard.press('Tab');
          assert.equal(await fixture.evaluate(() => document.activeElement.textContent), name);
          assert.match(await fixture.evaluate(() => document.activeElement.getAttribute('aria-label')), /contact Kiet Huynh/);
        }
        await fixture.keyboard.press('Shift+Tab');
        assert.equal(await fixture.evaluate(() => document.activeElement.textContent), 'Email');
        avatar = { src: '/broken-image.png' };
        contacts = [contacts[1], contacts[0]];
        await fixture.route('**/broken-image.png', (route) => route.fulfill({ status: 404, body: '' }));
        await fixture.reload();
        await fixture.locator('h1').waitFor();
        assert.equal(await fixture.locator('.avatar img:visible').count(), 0);
        assert.deepEqual(await fixture.locator('.contacts-list a').allTextContents(), ['LinkedIn', 'Facebook']);
        report.configuration = { delayedAvatar: 'pass', stableFrame: 'pass', errorFallback: 'pass', validContacts: 4, invalidOmitted: 8, keyboardOrder: 'pass', editReorder: 'pass' };
      }
    });
  }
  await t.test('native browser zoom at 200%', async (t) => {
    // A test-only local extension sets actual tab zoom, rather than CSS zoom
    // or CDP page-scale emulation. It never ships in the application.
    const extension = new URL('zoom-extension/', evidence);
    await mkdir(extension, { recursive: true });
    await writeFile(new URL('manifest.json', extension), JSON.stringify({
      manifest_version: 3, name: 'Local zoom verification', version: '1.0',
      permissions: ['tabs'], background: { service_worker: 'worker.js' },
    }));
    await writeFile(new URL('worker.js', extension), 'chrome.runtime.onInstalled.addListener(() => {});');
    const profile = await mkdtemp(fileURLToPath(new URL('zoom-profile-', evidence)));
    const context = await chromium.launchPersistentContext(profile, {
      channel: 'chromium', headless: true, viewport: { width: 1440, height: 1000 },
      args: [`--disable-extensions-except=${fileURLToPath(extension)}`, `--load-extension=${fileURLToPath(extension)}`],
    });
    t.after(() => context.close());
    const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker');
    const server = await preview({ root: frontendRoot, preview: { port: 0 } });
    t.after(() => server.close());
    const origin = `http://127.0.0.1:${server.httpServer.address().port}`;
    const page = context.pages()[0];
    await page.goto(origin);
    await page.getByRole('heading', { level: 1 }).waitFor();
    await worker.evaluate(async (origin) => {
      const tabs = await chrome.tabs.query({});
      const tab = tabs.find((tab) => tab.url.startsWith(origin));
      await chrome.tabs.setZoom(tab.id, 2);
    }, origin);
    await page.waitForFunction(() => innerWidth === 720);
    report.nativeZoom = await page.evaluate(() => ({
      zoom: '200%', physicalViewport: '1440x1000', cssWidth: innerWidth,
      cssHeight: innerHeight, scrollWidth: document.documentElement.scrollWidth,
      panelTops: [...document.querySelectorAll('.hero, .content-grid > section')].map((panel) => panel.getBoundingClientRect().top),
    }));
    assert.equal(report.nativeZoom.scrollWidth, 720);
    const tops = report.nativeZoom.panelTops;
    assert.ok(tops.every((top, index) => index === 0 || top > tops[index - 1]));
    // Capture the browser surface at its physical viewport size. Playwright's
    // full-page resizing uses CSS dimensions and crops native tab-zoom images.
    const session = await context.newCDPSession(page);
    const capture = await session.send('Page.captureScreenshot', { fromSurface: true, captureBeyondViewport: false });
    await writeFile(new URL('react-browser-zoom-200.png', evidence), Buffer.from(capture.data, 'base64'));
    await session.detach();
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
  });
  await writeFile(new URL('react-review.json', evidence), JSON.stringify(report, null, 2));
});
