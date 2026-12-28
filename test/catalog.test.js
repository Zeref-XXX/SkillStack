import test from 'node:test';
import assert from 'node:assert/strict';
import { problems, stages, videoSearch } from '../src/data.js';
import config from '../api/config.js';
import { paths, topicVideo, topicResources } from '../src/paths.js';

test('roadmap topics all have uniquely identifiable, categorized practice', () => {
  const topics = stages.flatMap((stage) => stage.topics);
  assert.equal(new Set(topics).size, topics.length);
  assert.equal(new Set(problems.map((p) => p.id)).size, problems.length);
  assert.ok(problems.length >= 100);
  for (const topic of topics) assert.ok(problems.some((p) => p.topic === topic), topic);
  for (const p of problems) {
    assert.ok(topics.includes(p.topic), p.topic);
    assert.ok(['Easy', 'Medium', 'Hard'].includes(p.difficulty), p.title);
    assert.match(p.url, /^https:\/\/(leetcode\.com\/problems|www\.geeksforgeeks\.org\/problems)\//);
  }
});

test('video searches include the requested topic and educator', () => {
  const link = new URL(videoSearch('Trees', 'Abdul Bari'));
  assert.equal(link.hostname, 'www.youtube.com');
  assert.match(link.searchParams.get('search_query'), /Abdul Bari Trees/);
});

test('configuration endpoint returns only the public settings', () => {
  const before = { ...process.env };
  process.env.MONGODB_URI = 'mongodb://private-credentials@localhost/test';
  process.env.BETTER_AUTH_SECRET = 'test-secret-not-for-production-123456789';
  process.env.BETTER_AUTH_URL = 'http://127.0.0.1:4173';
  let data;
  const response = {
    setHeader() {},
    status(code) { assert.equal(code, 200); return this; },
    json(value) { data = value; }
  };
  try {
    config({}, response);
    assert.deepEqual(data, { authConfigured: true });
  } finally {
    for (const key of ['MONGODB_URI', 'BETTER_AUTH_SECRET', 'BETTER_AUTH_URL']) {
      if (before[key] === undefined) delete process.env[key]; else process.env[key] = before[key];
    }
  }
});

test('requested curated resources are connected to the appropriate learning paths', () => {
  assert.ok(topicResources(paths.web, 'React').some((resource) => new URL(resource.url).hostname === 'www.greatfrontend.com'));
  assert.ok(paths.devops.educators.includes('Harkirat Singh'));
  assert.ok(paths.system.problems.length >= 30);
  assert.ok(paths.system.resources.some(([, , , url]) => url.includes('system-design-primer')));
  const requested = ['shivanshvasu', 'sriniously', 'chaiaurcode', 'CoderArmy9'];
  for (const handle of requested) {
    assert.ok(paths.web.resources.some(([, , , url]) => url === `https://www.youtube.com/@${handle}`), handle);
  }
  assert.ok(topicResources(paths.web, 'Backend APIs').some((resource) => resource.url.includes('@sriniously/search?')));
  assert.ok(topicResources(paths.dsa, 'Arrays').some((resource) => resource.url.includes('@CoderArmy9/search?')));
  assert.ok(!topicResources(paths.devops, 'Kubernetes').some((resource) => resource.url.includes('@sriniously')));
  for (const path of Object.values(paths)) {
    for (const [, , source, url] of path.resources) {
      assert.equal(new URL(url).protocol, 'https:');
      assert.ok(source);
    }
  }
});

test('web frontend practice links are individually trackable and connected to their topics', () => {
  const practice = paths.web.problems.filter((item) => item.id.startsWith('web:frontend-practice:'));
  assert.ok(practice.some((item) => item.topic === 'JavaScript Fundamentals' && new URL(item.url).hostname === 'leetcode.com'));
  assert.ok(practice.some((item) => item.topic === 'React' && new URL(item.url).hostname === 'www.greatfrontend.com'));
  for (const difficulty of ['Easy', 'Medium', 'Hard']) assert.ok(practice.some((item) => item.difficulty === difficulty), difficulty);
  assert.ok(topicResources(paths.web, 'React').some((resource) => resource.name.includes('Namaste React') && resource.name.includes('paid')));
});

test('all paths contain distinct, categorized items and working-format resource links', () => {
  const allIds = new Set();
  for (const path of Object.values(paths)) {
    const topics = path.stages.flatMap((stage) => stage.topics);
    assert.equal(new Set(topics).size, topics.length);
    for (const topic of topics) assert.ok(path.problems.some((item) => item.topic === topic), topic);
    for (const item of path.problems) {
      assert.ok(!allIds.has(item.id), item.id);
      allIds.add(item.id);
      assert.ok(topics.includes(item.topic));
      assert.ok(['Easy', 'Medium', 'Hard'].includes(item.difficulty));
      assert.equal(new URL(item.url).protocol, 'https:');
    }
    assert.match(new URL(topicVideo(path, topics[0], path.educators[0])).hostname, /youtube\.com$/);
  }
});
