import test from 'node:test';
import assert from 'node:assert/strict';
import { pendingKeyFor, progressKey, summarizeActivity } from '../src/activity.js';

const paths = {
  dsa: { id: 'dsa', name: 'DSA', problems: [{ id: 'a', title: 'Problem A' }, { id: 'b', title: 'Problem B' }] },
  web: { id: 'web', name: 'Web', problems: [{ id: 'c', title: 'Project C' }] }
};

test('activity combines path progress and filters undone and undated items', () => {
  const saved = { dsa: ['a', 'b'], web: ['c'] };
  const rows = [
    { problemId: 'a', solved: true, updatedAt: '2026-01-01T00:00:00Z' },
    { problemId: 'b', solved: true, updatedAt: '2026-01-02T00:00:00Z' },
    { problemId: 'c', solved: false, updatedAt: '2026-01-03T00:00:00Z' }
  ];
  const summary = summarizeActivity(paths, saved, { dsa: { b: false }, web: {} }, rows, 'web', new Set(['c']), {
    c: '2026-01-04T00:00:00Z'
  });
  assert.deepEqual(summary.sections.map(({ completed }) => completed), [1, 1]);
  assert.deepEqual(summary.recent.map(({ id }) => id), ['c', 'a']);
  const undated = summarizeActivity(paths, { dsa: ['a'] }, {}, null, 'dsa', new Set(['a']), {});
  assert.equal(undated.sections[0].completed, 1);
  assert.deepEqual(undated.recent, []);
});

test('track and user keys keep progress queues separate', () => {
  assert.notEqual(progressKey('dsa'), progressKey('web'));
  assert.notEqual(pendingKeyFor('web', 'user-1'), pendingKeyFor('web', 'user-2'));
  assert.notEqual(pendingKeyFor('dsa', 'user-1'), pendingKeyFor('web', 'user-1'));
});

test('dashboard counts topics and difficulties after pending changes across paths', () => {
  const tracks = {
    dsa: { id: 'dsa', name: 'DSA', problems: [
      { id: 'a', title: 'A', topic: 'Arrays', difficulty: 'Easy' },
      { id: 'b', title: 'B', topic: 'Arrays', difficulty: 'Hard' },
      { id: 'c', title: 'C', topic: 'Trees', difficulty: 'Medium' }
    ] },
    web: { id: 'web', name: 'Web', problems: [
      { id: 'd', title: 'D', topic: 'React', difficulty: 'Medium' }
    ] }
  };
  const summary = summarizeActivity(tracks, { dsa: ['a', 'b'], web: [] }, { dsa: { b: false }, web: { d: true } }, null, 'dsa', new Set(['a']), {});
  assert.deepEqual(summary.sections.map(({ completed, topicsCovered, topicsTotal }) => ({ completed, topicsCovered, topicsTotal })), [
    { completed: 1, topicsCovered: 1, topicsTotal: 2 },
    { completed: 1, topicsCovered: 1, topicsTotal: 1 }
  ]);
  assert.deepEqual(summary.difficulties, { Easy: { completed: 1, total: 1 }, Medium: { completed: 1, total: 2 }, Hard: { completed: 0, total: 1 } });
  assert.deepEqual(summary.recent, []);
});
