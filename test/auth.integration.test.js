import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { randomBytes } from 'node:crypto';
import authHandler from '../api/auth/[...all].js';
import progressHandler from '../api/progress.js';
import { closeDatabase, getDatabase } from '../lib/database.js';

test('MongoDB accounts isolate profiles and progress and persist across sign-in', { timeout: 240000 }, async () => {
  const keys = ['MONGODB_URI', 'MONGODB_DB', 'BETTER_AUTH_SECRET', 'BETTER_AUTH_URL'];
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  let mongo;
  let server;
  try {
    mongo = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    process.env.MONGODB_URI = mongo.getUri();
    process.env.MONGODB_DB = 'compass_auth_test';
    process.env.BETTER_AUTH_SECRET = randomBytes(48).toString('base64url');
    server = createServer(async (request, response) => {
      if (request.url.startsWith('/api/auth/')) {
        await authHandler(request, response);
        return;
      }
      response.status = (status) => { response.statusCode = status; return response; };
      response.json = (value) => { response.setHeader('Content-Type', 'application/json'); response.end(JSON.stringify(value)); };
      if (request.method === 'POST') {
        let body = '';
        for await (const chunk of request) body += chunk;
        request.body = JSON.parse(body);
      }
      await progressHandler(request, response);
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const origin = `http://127.0.0.1:${server.address().port}`;
    process.env.BETTER_AUTH_URL = origin;
    async function request(url, body, cookie) {
      const response = await fetch(origin + url, {
        method: body ? 'POST' : 'GET',
        headers: {
          origin,
          ...(body ? { 'Content-Type': 'application/json' } : {}),
          ...(cookie ? { cookie } : {})
        },
        ...(body ? { body: JSON.stringify(body) } : {})
      });
      return {
        status: response.status,
        data: await response.json(),
        cookie: response.headers.getSetCookie().map((entry) => entry.split(';')[0]).join('; ')
      };
    }
    const short = await request('/api/auth/sign-up/email', { email: 'short@example.test', name: 'Short', password: '1234567' });
    assert.equal(short.status, 400);
    const password = randomBytes(6).toString('base64url');
    assert.equal(password.length, 8);
    const first = await request('/api/auth/sign-up/email', { email: 'first@example.test', name: 'First', password });
    assert.equal(first.status, 200);
    assert.ok(first.cookie);
    const saved = await request('/api/progress', { rows: [{ problemId: 'leetcode:two-sum', solved: true }] }, first.cookie);
    assert.equal(saved.status, 200);
    assert.equal((await request('/api/progress', { profile: { displayName: 'First profile' } }, first.cookie)).status, 200);
    const accountData = await request('/api/progress', undefined, first.cookie);
    assert.equal(accountData.data.profile.displayName, 'First profile');
    assert.equal(accountData.data.rows[0].problemId, 'leetcode:two-sum');
    assert.ok(accountData.data.rows[0].updatedAt);

    const second = await request('/api/auth/sign-up/email', { email: 'second@example.test', name: 'Second', password });
    assert.equal(second.status, 200);
    assert.notEqual(first.data.user.id, second.data.user.id);
    assert.deepEqual((await request('/api/progress', undefined, second.cookie)).data, { rows: [], profile: null });
    await request('/api/progress', { userId: first.data.user.id, profile: { displayName: 'Second profile' } }, second.cookie);
    assert.equal((await request('/api/progress', undefined, first.cookie)).data.profile.displayName, 'First profile');
    assert.equal((await request('/api/progress')).status, 401);

    assert.equal((await request('/api/auth/sign-out', {}, first.cookie)).status, 200);
    assert.equal((await request('/api/progress', undefined, first.cookie)).status, 401);
    const signedIn = await request('/api/auth/sign-in/email', { email: 'first@example.test', password });
    assert.equal(signedIn.status, 200);
    assert.equal(signedIn.data.user.id, first.data.user.id);
    assert.equal((await request('/api/progress', undefined, signedIn.cookie)).data.rows.length, 1);
    const { database } = await getDatabase();
    const credential = await database.collection('account').findOne({ providerId: 'credential' });
    assert.ok(credential.password);
    assert.notEqual(credential.password, password);
  } finally {
    if (server) await new Promise((resolve) => server.close(resolve));
    await closeDatabase();
    if (mongo) await mongo.stop();
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
});
