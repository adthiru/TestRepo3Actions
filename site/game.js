// Pure tic-tac-toe rules, shared by the page (app.js) and the tests.
(function (root) {
  const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6],            // diagonals
  ];

  function newGame() {
    return { board: Array(9).fill(null), next: 'X', winner: null, line: null };
  }

  function findWinner(board) {
    for (const line of LINES) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line };
      }
    }
    if (board.every(Boolean)) return { winner: 'draw', line: null };
    return { winner: null, line: null };
  }

  // Returns a new state; an illegal move returns the same state unchanged.
  function play(state, index) {
    if (state.winner || state.board[index] || index < 0 || index > 8) return state;
    const board = state.board.slice();
    board[index] = state.next;
    const { winner, line } = findWinner(board);
    return { board, next: state.next === 'X' ? 'O' : 'X', winner, line };
  }

  const api = { newGame, play, findWinner };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.TicTacToe = api;
})(this);
