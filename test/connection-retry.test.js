import test from 'node:test';
import assert from 'node:assert/strict';
import { isTransientConnectionFailure, retryMongoConnection } from '../lib/connection-retry.js';

test('retries transient DNS failures before returning a successful connection', async () => {
  let attempts = 0;
  const delays = [];
  const result = await retryMongoConnection(async () => {
    attempts++;
    if (attempts < 3) throw Object.assign(new Error('DNS unavailable'), { code: 'ESERVFAIL' });
    return 'connected';
  }, async (ms) => delays.push(ms));
  assert.equal(result, 'connected');
  assert.equal(attempts, 3);
  assert.deepEqual(delays, [500, 1000]);
});

test('does not retry authentication failures and limits DNS retries', async () => {
  let attempts = 0;
  const denied = Object.assign(new Error('Authentication failed'), { code: 18 });
  await assert.rejects(retryMongoConnection(async () => { attempts++; throw denied; }, async () => {}), (error) => error === denied);
  assert.equal(attempts, 1);
  attempts = 0;
  const dns = Object.assign(new Error('DNS unavailable'), { code: 'ENOTFOUND' });
  await assert.rejects(retryMongoConnection(async () => { attempts++; throw dns; }, async () => {}), (error) => error === dns);
  assert.equal(attempts, 3);
});

test('recognizes DNS errors inside MongoDB server selection failures', () => {
  const dns = { name: 'MongoNetworkError', cause: { code: 'ENOTFOUND' } };
  const error = { name: 'MongoServerSelectionError', cause: dns, reason: { servers: new Map([['a', { error: dns }], ['b', { error: dns }]]) } };
  assert.equal(isTransientConnectionFailure(error), true);
  error.reason.servers.set('timeout', { error: { name: 'MongoNetworkTimeoutError' } });
  assert.equal(isTransientConnectionFailure(error), true);
  error.reason.servers.set('c', { error: { code: 'ECONNREFUSED' } });
  assert.equal(isTransientConnectionFailure(error), false);
});
