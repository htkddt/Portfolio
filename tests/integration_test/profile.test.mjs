import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { test } from 'node:test';

const requireFrontend = createRequire(new URL('../../frontend/package.json', import.meta.url));
const { chromium } = requireFrontend('playwright');
const { createServer, preview } = await import(pathToFileURL(requireFrontend.resolve('vite')));
const frontendRoot = fileURLToPath(new URL('../../frontend', import.meta.url));
const evidence = new URL('../../.local-check/profile/', import.meta.url);

test('professional React profile: content, layout, keyboard, history and backend independence', { timeout: 60000 }, async (t) => {
  await mkdir(evidence, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());
  const report = { browser: browser.version(), layouts: [], keyboard: [], limitations: [
    'Root font doubling is simulated text resize; native zoom is checked separately.',
    'Screen reader and native OS text-only settings remain unverified.',
    'Present employment status, year-specific lessons and final project navigation require owner confirmation.',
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
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('request', (request) => {
        if (new URL(request.url()).pathname.startsWith('/api/')) apiRequests.push(request.url());
      });
      // No backend is started. Any accidental API request fails explicitly.
      await page.route('**/api/**', (route) => route.abort());
      await page.goto(origin);
      await page.getByRole('heading', { level: 1, name: 'Software Engineer.' }).waitFor();
      assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
      assert.equal(await page.title(), 'Huynh Tuan Kiet — Software Engineer');
      assert.match(await page.locator('.brand').innerText(), /Huynh Tuan Kiet/);
      const body = await page.locator('body').innerText();
      assert.doesNotMatch(body, /sample|placeholder|\[Display name\]|\[Start date\]|\[Skill|Building with intent/i);
      assert.doesNotMatch(body, /@|Stereo Vision|PID DC Motor|Bachelor of Engineering/);
      assert.equal(await page.locator('.recent h3').innerText(), 'Embedded Software Engineer');
      assert.equal(await page.locator('.recent .organization').innerText(), 'Ban Vien Corporation (Onsite at Renesas)');
      assert.equal(await page.locator('.recent .period').innerText(), 'May 2026 — Present');
      assert.equal(await page.locator('.recent .contributions li').count(), 6);
      assert.equal(await page.locator('.timeline article').count(), 1);
      assert.equal(await page.locator('.timeline h3').innerText(), 'C++ Developer');
      assert.equal(await page.locator('.timeline .organization').innerText(), 'TerraLogic Inc.');
      assert.equal(await page.locator('.timeline .period').innerText(), 'Jun 2024 — May 2026');
      assert.equal(await page.locator('.timeline .contributions li').count(), 5);
      assert.deepEqual(await page.locator('.skill-group h3').allTextContents(), [
        'Programming', 'Embedded & System', 'Protocols', 'Testing & Quality', 'Tools',
      ]);
      assert.equal(await page.locator('.skills li').count(), 32);
      assert.deepEqual(await page.locator('nav a').evaluateAll((links) => links.map((link) => link.getAttribute('href'))), [
        '#main', '#experience', '#skills',
      ]);
      assert.equal(await page.getByRole('navigation', { name: 'Primary' }).count(), 1);
      assert.equal(await page.getByRole('status').count(), 0);
      assert.equal(await page.locator('img, a[href^="mailto:"], a[download], a[href="/projects"]').count(), 0);
      assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'noindex, nofollow');
      assert.equal(await page.evaluate(() => document.activeElement.tagName), 'BODY');

      for (const [width, height] of [[360, 800], [768, 1024], [1440, 1000]]) {
        await page.setViewportSize({ width, height });
        for (const scale of [100, 200]) {
          await page.evaluate((scale) => { document.documentElement.style.fontSize = `${scale}%`; }, scale);
          const layout = await page.evaluate(() => {
            const rect = (element) => {
              const { x, y, width, height } = element.getBoundingClientRect();
              return { x, y, width, height };
            };
            return {
              width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
              panels: [...document.querySelectorAll('.journal > section')].map(rect),
              links: [...document.querySelectorAll('nav a')].map((link) => ({
                ...rect(link), hash: link.hash, target: !!document.getElementById(link.hash.slice(1)),
              })),
            };
          });
          assert.equal(layout.scrollWidth, width, `${mode} ${width}px ${scale}% overflow`);
          assert.ok(layout.links.every((link) => link.width >= 44 && link.height >= 44 && link.target));
          const [hero, recent, timeline, toolkit] = layout.panels;
          // Media-query rem units use the browser's initial font size, not the
          // document root override used here to exercise text reflow.
          if (width === 1440) {
            assert.equal(hero.y, recent.y);
            assert.equal(timeline.y, toolkit.y);
            assert.ok(Math.abs(hero.width / recent.width - 1.4) < 0.02);
          } else {
            assert.ok(hero.y < recent.y && recent.y < timeline.y && timeline.y < toolkit.y);
          }
          report.layouts.push({ mode, scale, ...layout });
          if (mode === 'preview') await page.screenshot({ path: fileURLToPath(new URL(`react-${width}-${scale}.png`, evidence)), fullPage: true });
        }
      }

      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(origin);
      await page.getByRole('heading', { level: 1 }).waitFor();
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
      assert.ok((await page.locator('.skip').boundingBox()).y >= 0);
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'main');

      await page.goto(origin);
      await page.getByRole('heading', { level: 1 }).waitFor();
      for (const name of ['Skip to content', 'Profile', 'Experience', 'Skills']) {
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(() => document.activeElement.textContent), name);
      }
      await page.keyboard.press('Shift+Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Experience');
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'experience');
      assert.equal(new URL(page.url()).hash, '#experience');
      const focus = await page.locator('#experience').evaluate((element) => ({
        outline: getComputedStyle(element).outlineWidth,
        top: element.getBoundingClientRect().top,
      }));
      assert.equal(focus.outline, '3px');
      assert.ok(focus.top >= 0 && focus.top < 800);
      if (mode === 'preview') await page.screenshot({ path: fileURLToPath(new URL('react-keyboard-focus.png', evidence)) });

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
      await page.goto(`${origin}/#skills`);
      await page.waitForFunction(() => document.activeElement.id === 'skills');
      await page.getByRole('link', { name: 'Profile', exact: true }).click();
      assert.equal(await page.evaluate(() => document.activeElement.id), 'main');
      await page.evaluate(() => { location.hash = ''; });
      await page.waitForFunction(() => document.activeElement.id === 'main');

      await page.emulateMedia({ forcedColors: 'active' });
      await page.getByRole('link', { name: 'Experience', exact: true }).click();
      assert.equal(await page.locator('#experience').evaluate((element) => getComputedStyle(element).outlineStyle), 'solid');
      assert.equal(await page.locator('#experience').evaluate((element) => getComputedStyle(element).outlineWidth), '3px');
      await page.emulateMedia({ forcedColors: 'none' });
      report.keyboard.push({ mode, skip: 'pass', order: 'pass', sectionFocus: focus, history: 'pass', forcedColors: 'pass' });

      assert.deepEqual(apiRequests, [], 'Static profile must not request backend data');
      assert.deepEqual(errors, []);
      await page.goto(`${origin}/missing`);
      await page.getByRole('heading', { name: 'Not found' }).waitFor();
      await page.getByRole('link', { name: 'Return to profile' }).click();
      await page.getByRole('heading', { level: 1, name: 'Software Engineer.' }).waitFor();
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
      panelTops: [...document.querySelectorAll('.journal > section')].map((panel) => panel.getBoundingClientRect().top),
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
