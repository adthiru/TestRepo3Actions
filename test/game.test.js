const test = require('node:test');
const assert = require('node:assert');
const { newGame, play, findWinner } = require('../site/game.js');

const playAll = (moves) => moves.reduce(play, newGame());

test('players alternate, starting with X', () => {
  const s = playAll([0, 4]);
  assert.deepStrictEqual(s.board.slice(0, 5), ['X', null, null, null, 'O']);
  assert.strictEqual(s.next, 'X');
});

test('a taken cell is not overwritten', () => {
  const s = playAll([0, 0]);
  assert.strictEqual(s.board[0], 'X');
  assert.strictEqual(s.next, 'O');
});

test('detects a row win and the winning line', () => {
  const s = playAll([0, 3, 1, 4, 2]);
  assert.strictEqual(s.winner, 'X');
  assert.deepStrictEqual(s.line, [0, 1, 2]);
});

test('detects a diagonal win for O', () => {
  const s = playAll([1, 0, 2, 4, 3, 8]);
  assert.strictEqual(s.winner, 'O');
});

test('no moves after the game is won', () => {
  const won = playAll([0, 3, 1, 4, 2]);
  assert.strictEqual(play(won, 8), won);
});

test('detects a draw', () => {
  assert.strictEqual(findWinner(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']).winner, 'draw');
});
