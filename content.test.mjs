import assert from 'node:assert/strict';
import { test } from 'node:test';
import { languages, stages } from './content.mjs';

test('the 4×4 grid has a three-or-more-letter clue in both directions for every tile', () => {
  const { size, words } = stages[1];
  const board = Array.from({ length: size * size }, () => ({}));
  for (const { direction, cells, clues, answer } of words) {
    assert.ok(cells.length >= 3);
    assert.equal(cells.length, answer.length);
    assert.equal(clues.length, languages.length);
    assert.ok(clues.every(Boolean));
    assert.ok(cells.every((cell, index) => cell === cells[0] + index * (direction === 'across' ? 1 : size)));
    cells.forEach((cell, index) => {
      assert.equal(board[cell][direction], undefined);
      board[cell][direction] = answer[index];
    });
  }
  for (const cell of board) {
    assert.ok(cell.across);
    assert.equal(cell.across, cell.down);
  }
});
