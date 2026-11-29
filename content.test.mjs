import assert from 'node:assert/strict';
import { test } from 'node:test';
import { languages, stages } from './content.mjs';
import { celebrationScenes } from './celebration.mjs';

test('the 4×4 grid has a three-or-more-letter clue in both directions for every tile', () => {
  const { size, words } = stages.find(stage => stage.id === '4x4-1');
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

test('all 56 puzzles use real uninterrupted slots, matching crossings and seven clues', () => {
  assert.equal(stages.length, 56);
  assert.equal(new Set(stages.map(stage => stage.id)).size, 56);
  const layouts = new Set();
  for (let size = 3; size <= 16; size++) {
    const group = stages.filter(stage => stage.size === size);
    assert.equal(group.length, 4);
    for (const { id, words, barred } of group) {
      const board = new Map();
      const entries = new Set();
      const edges = new Map();
      const occupancy = new Set();
      for (const { direction, cells, clues, answer } of words) {
        assert.match(answer, /^[ぁ-ゖ]{2,}$/u, id);
        assert.equal(cells.length, answer.length, id);
        assert.equal(clues.length, languages.length, id);
        assert.ok(clues.every(clue => typeof clue === 'string' && clue.trim()), id);
        const step = direction === 'across' ? 1 : size;
        cells.forEach((cell, index) => {
          assert.ok(cell >= 0 && cell < size * size, id);
          assert.equal(cell, cells[0] + step * index, id);
          if (direction === 'across') assert.equal(Math.floor(cell / size), Math.floor(cells[0] / size), id);
          if (board.has(cell)) assert.equal(board.get(cell), answer[index], id);
          board.set(cell, answer[index]);
          const key = direction + ':' + cell;
          assert.ok(!occupancy.has(key), id);
          occupancy.add(key);
          if (index > 0) {
            const previous = cells[index - 1];
            if (!edges.has(previous)) edges.set(previous, []);
            if (!edges.has(cell)) edges.set(cell, []);
            edges.get(previous).push(cell);
            edges.get(cell).push(previous);
          }
        });
        entries.add(direction + ':' + cells.join(','));
      }
      if (!barred) assert.equal(new Set(words.map(word => word.answer)).size, words.length, id);
      assert.ok(size * size - board.size <= 4, id);
      const signature = Array.from({ length: size * size }, (_, index) => board.get(index) || '#').join('');
      assert.ok(!layouts.has(signature), id);
      layouts.add(signature);
      const reached = new Set([words[0].cells[0]]);
      const queue = [...reached];
      while (queue.length) {
        const cell = queue.pop();
        for (const next of edges.get(cell) ?? []) {
          if (!board.has(next) || reached.has(next)) continue;
          reached.add(next);
          queue.push(next);
        }
      }
      assert.equal(reached.size, board.size, id);
      if (barred) continue;
      for (const direction of ['across', 'down']) {
        const step = direction === 'across' ? 1 : size;
        for (let line = 0; line < size; line++) {
          let run = [];
          for (let offset = 0; offset <= size; offset++) {
            const cell = (direction === 'across' ? line * size : line) + offset * step;
            if (offset < size && board.has(cell)) run.push(cell);
            else {
              if (run.length > 1) assert.ok(entries.delete(direction + ':' + run.join(',')), id);
              run = [];
            }
          }
        }
      }
      assert.equal(entries.size, 0, id);
    }
  }
});


test('each stage has its own celebration scene and motif', () => {
  assert.equal(celebrationScenes.length, stages.length);
  assert.equal(new Set(celebrationScenes.map(([id]) => id)).size, stages.length);
  assert.equal(new Set(celebrationScenes.map(([, motif]) => motif)).size, stages.length);
});

test('each 3×3 puzzle has at most two black squares and every white square is fully crossed', () => {
  for (const stage of stages.filter(puzzle => puzzle.size === 3)) {
    const across = new Set(stage.words.filter(word => word.direction === 'across').flatMap(word => word.cells));
    const down = new Set(stage.words.filter(word => word.direction === 'down').flatMap(word => word.cells));
    assert.deepEqual(across, down, stage.id);
    assert.ok(9 - across.size <= 2, stage.id);
  }
});
