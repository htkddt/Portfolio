import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { test } from 'node:test';

const requireFrontend = createRequire(new URL('../../frontend/package.json', import.meta.url));
const { chromium } = requireFrontend('playwright');
const { createServer, preview } = await import(pathToFileURL(requireFrontend.resolve('vite')));
const requireBackend = createRequire(new URL('../../backend/package.json', import.meta.url));
const { createApp } = requireBackend('./dist/app.js');
const frontendRoot = fileURLToPath(new URL('../../frontend', import.meta.url));

test('React connects through the local proxy in development and build preview', { timeout: 60000 }, async (t) => {
  const app = await createApp();
  t.after(() => app.close());
  await app.listen(0, '127.0.0.1');
  const previousTarget = process.env.BACKEND_URL;
  process.env.BACKEND_URL = await app.getUrl();
  t.after(() => {
    if (previousTarget === undefined) delete process.env.BACKEND_URL;
    else process.env.BACKEND_URL = previousTarget;
  });

  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());

  for (const mode of ['development', 'preview']) {
    await t.test(mode, async (t) => {
      const options = { root: frontendRoot, server: { port: 0 }, preview: { port: 0 } };
      const server = mode === 'development' ? await createServer(options) : await preview(options);
      t.after(() => server.close());
      if (mode === 'development') await server.listen();
      const address = server.httpServer.address();
      const page = await browser.newPage();
      t.after(() => page.close());
      page.setDefaultTimeout(10000);
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));

      const healthResponse = page.waitForResponse((response) =>
        response.url().endsWith('/api/health') && response.status() === 200);
      await page.goto(`http://127.0.0.1:${address.port}/health`);
      assert.deepEqual(await (await healthResponse).json(), { status: 'ok' });
      await page.getByRole('status').filter({ hasText: 'Backend connected.' }).waitFor();

      for (const body of ['not JSON', '{"status":"down"}']) {
        await page.route('**/api/health', (route) => route.fulfill({
          status: 200, contentType: 'application/json', body,
        }));
        await page.getByRole('button', { name: 'Retry' }).click();
        await page.getByRole('status').filter({ hasText: 'Unable to connect' }).waitFor();
        await page.unroute('**/api/health');
      }

      await page.route('**/api/health', (route) => route.fulfill({ status: 503, body: 'Unavailable' }));
      await page.getByRole('button', { name: 'Retry' }).click();
      await page.getByRole('status').filter({ hasText: 'Unable to connect' }).waitFor();
      await page.unroute('**/api/health');
      await page.getByRole('button', { name: 'Retry' }).click();
      await page.getByRole('status').filter({ hasText: 'Backend connected.' }).waitFor();
      assert.deepEqual(errors, []);
    });
  }
});
