const assert = require('node:assert/strict');
const { test } = require('node:test');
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
  assert.equal((await fetch(`${url}/api/missing`)).status, 404);
});
