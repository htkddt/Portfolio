import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const origin = process.env.DELIVERY_ORIGIN;
const requireFrontend = createRequire(new URL('../../frontend/package.json', import.meta.url));

test('delivery origin serves profile assets, deep links and NestJS API boundaries', {
  skip: !origin && 'Set DELIVERY_ORIGIN to test an existing server or authorized Preview',
  timeout: 60000,
}, async (t) => {
  const { chromium } = requireFrontend('playwright');
  const base = new URL(origin).origin;
  const report = [];
  for (const path of ['/api/health', '/api', '/api/', '/api/missing']) {
    const response = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(10000) });
    assert.match(response.headers.get('content-type'), /application\/json/);
    const body = await response.json();
    report.push({ path, status: response.status, body });
    assert.equal(response.status, path === '/api/health' ? 200 : 404);
    if (path === '/api/health') assert.deepEqual(body, { status: 'ok' });
    else {
      assert.equal(body.statusCode, 404);
      assert.equal(body.error, 'Not Found');
      assert.match(body.message, /^Cannot GET \/api/);
    }
  }

  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  const response = await page.goto(base);
  assert.equal(response.status(), 200);
  assert.match(response.headers()['content-type'], /text\/html/);
  await page.getByRole('heading', { level: 1, name: 'Huynh Tuan Kiet' }).waitFor();
  const assets = await page.evaluate(() => {
    const linked = [...document.querySelectorAll('script[src], link[rel="stylesheet"][href]')]
      .map((item) => ({ url: item.src || item.href, type: item.tagName === 'SCRIPT' ? 'javascript' : 'css' }));
    // Vite development injects styles from module imports; builds use CSS links.
    for (const resource of performance.getEntriesByType('resource')) {
      if (/\.css(?:\?|$)/.test(resource.name) && !linked.some((asset) => asset.url === resource.name)) {
        linked.push({ url: resource.name, type: 'css' });
      }
    }
    return linked;
  });
  assert.ok(await page.evaluate(() => document.styleSheets.length > 0));
  assert.ok(assets.some((asset) => asset.type === 'javascript'));
  assert.ok(assets.some((asset) => asset.type === 'css'));
  for (const asset of assets) {
    assert.equal(new URL(asset.url).origin, base);
    const response = await fetch(asset.url, { signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), asset.type === 'css' ? /text\/css|javascript/ : /javascript/);
    assert.ok((await response.text()).length > 0);
    report.push({ path: new URL(asset.url).pathname, status: response.status, contentType: response.headers.get('content-type') });
  }
  for (const action of ['load', 'reload']) {
    const health = page.waitForResponse((response) => response.url() === `${base}/api/health`);
    const response = action === 'load' ? await page.goto(`${base}/health`) : await page.reload();
    assert.equal(response.status(), 200);
    assert.equal(page.url(), `${base}/health`);
    assert.deepEqual(await (await health).json(), { status: 'ok' });
    await page.getByRole('status').filter({ hasText: 'Backend connected.' }).waitFor();
  }
  await page.route(`${base}/api/health`, (route) => route.fulfill({ status: 503, body: 'Unavailable' }));
  const retry = page.getByRole('button', { name: 'Retry' });
  await retry.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('status').filter({ hasText: 'Unable to connect' }).waitFor();
  await page.unroute(`${base}/api/health`);
  await retry.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('status').filter({ hasText: 'Backend connected.' }).waitFor();
  report.push({ deepLink: 'load/reload pass', keyboardRetry: '503/recovery pass' });
  assert.deepEqual(errors, []);
  t.diagnostic(JSON.stringify(report));
});
