const assert = require('node:assert/strict');
const { test } = require('node:test');
const { spawn } = require('node:child_process');
const { createServer } = require('node:net');
const { once } = require('node:events');
const { setTimeout: delay } = require('node:timers/promises');
const path = require('node:path');
const { createApp } = require('../../backend/dist/app.js');

test('NestJS serves the health contract and returns 404 for unknown routes', async (t) => {
  const app = await createApp();
  t.after(() => app.close());
  await app.listen(0, '127.0.0.1');
  const url = await app.getUrl();

  const response = await fetch(`${url}/api/health`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await response.json(), { status: 'ok' });
  for (const path of ['/api', '/api/', '/api/missing']) {
    const missing = await fetch(`${url}${path}`);
    assert.equal(missing.status, 404);
    assert.match(missing.headers.get('content-type'), /application\/json/);
    const body = await missing.json();
    assert.equal(body.statusCode, 404);
    assert.equal(body.error, 'Not Found');
    assert.equal(body.message, `Cannot GET ${path}`);
  }
});

test('development and compiled entrypoints honor PORT and retain the API prefix', { timeout: 30000 }, async (t) => {
  for (const args of [['-r', 'ts-node/register', 'src/main.ts'], ['dist/main.js']]) {
    await t.test(args.at(-1), async (t) => {
      const reservation = createServer();
      reservation.listen(0, '127.0.0.1');
      await once(reservation, 'listening');
      const port = reservation.address().port;
      await new Promise((resolve) => reservation.close(resolve));
      const child = spawn(process.execPath, args, {
        cwd: path.resolve(__dirname, '../../backend'),
        env: { ...process.env, PORT: String(port) },
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      let logs = '';
      child.stdout.on('data', (chunk) => { logs += chunk; });
      child.stderr.on('data', (chunk) => { logs += chunk; });
      const exited = once(child, 'exit');
      t.after(async () => {
        if (child.exitCode === null && child.signalCode === null) child.kill();
        await exited;
      });
      let response;
      for (let attempt = 0; attempt < 100; attempt++) {
        try {
          response = await fetch(`http://127.0.0.1:${port}/api/health`, { signal: AbortSignal.timeout(500) });
          break;
        } catch {
          if (child.exitCode !== null) break;
          await delay(100);
        }
      }
      assert.ok(response, `Entrypoint did not become ready: ${logs}`);
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { status: 'ok' });
      assert.equal((await fetch(`http://127.0.0.1:${port}/health`)).status, 404);
    });
  }
});
