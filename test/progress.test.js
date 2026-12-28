import test from 'node:test';
import assert from 'node:assert/strict';
import handler from '../api/progress.js';

function response() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.code = code; return this; },
    json(value) { this.body = value; return this; }
  };
}

test('progress endpoint requires cloud configuration and authentication', async () => {
  const keys = ['MONGODB_URI', 'BETTER_AUTH_SECRET', 'BETTER_AUTH_URL'];
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  try {
    for (const key of keys) delete process.env[key];
    const unavailable = response();
    await handler({ method: 'GET', headers: {} }, unavailable);
    assert.equal(unavailable.code, 503);
    process.env.MONGODB_URI = 'mongodb://localhost/test';
    process.env.BETTER_AUTH_SECRET = 'test-secret-not-for-production-123456789';
    process.env.BETTER_AUTH_URL = 'http://127.0.0.1:4173';
    const unauthorized = response();
    await handler({ method: 'GET', headers: {} }, unauthorized);
    assert.equal(unauthorized.code, 401);
    const method = response();
    await handler({ method: 'DELETE', headers: {} }, method);
    assert.equal(method.code, 405);
    const origin = response();
    await handler({ method: 'POST', headers: { origin: 'https://another-site.example' } }, origin);
    assert.equal(origin.code, 403);
  } finally {
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
});
