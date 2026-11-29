import assert from 'node:assert/strict';
import { test } from 'node:test';
import { topScores } from './ranking.mjs';

test('ranks only the best total score for each player and returns no more than three', () => {
  const scores = [
    { uid: 'a', name: 'A', score: 100 }, { uid: 'b', name: 'B', score: 600 },
    { uid: 'c', name: 'C', score: 500 }, { uid: 'd', name: 'D', score: 200 },
    { uid: 'b', name: 'B', score: 50 }, null
  ];
  const next = topScores(scores, { uid: 'a', name: 'A', score: 750 });
  assert.deepEqual(next.map(row => [row.uid, row.score]), [['a', 750], ['b', 600], ['c', 500]]);
});

test('an invalid saved value starts with an empty ranking', () => {
  assert.deepEqual(topScores({}), []);
});
