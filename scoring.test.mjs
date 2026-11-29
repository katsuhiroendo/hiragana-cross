import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pointsForMove } from './scoring.mjs';

test('scores a mistake or a revealed letter separately from completed words', () => {
  assert.equal(pointsForMove({ completedWords: 0, wrong: true }), -10);
  assert.equal(pointsForMove({ completedWords: 0, hint: true }), -25);
  assert.equal(pointsForMove({ completedWords: 1, hint: true }), 75);
  assert.equal(pointsForMove({ completedWords: 0 }), 0);
});

test('awards both words at a crossing and adds a hint-free clear bonus once per clear move', () => {
  assert.equal(pointsForMove({ completedWords: 2, clearedWithoutHints: true }), 250);
  assert.equal(pointsForMove({ completedWords: 2 }), 200);
});
