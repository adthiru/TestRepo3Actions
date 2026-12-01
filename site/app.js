// Wires the rules in game.js to the page.
(function () {
  const { newGame, play } = window.TicTacToe;
  const boardEl = document.getElementById('board');
  const statusEl = document.getElementById('status');
  const scoreEl = { X: document.getElementById('score-x'), O: document.getElementById('score-o'), draw: document.getElementById('score-draw') };
  const score = { X: 0, O: 0, draw: 0 };
  let state = newGame();

  const cells = Array.from({ length: 9 }, (_, i) => {
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.type = 'button';
    cell.dataset.index = String(i);
    cell.setAttribute('aria-label', `Cell ${i + 1}`);
    cell.addEventListener('click', () => {
      const before = state;
      state = play(state, i);
      if (state !== before && state.winner) score[state.winner] += 1;
      render();
    });
    boardEl.appendChild(cell);
    return cell;
  });

  document.getElementById('reset').addEventListener('click', () => {
    state = newGame();
    render();
  });

  function render() {
    state.board.forEach((mark, i) => {
      cells[i].textContent = mark || '';
      cells[i].disabled = Boolean(mark || state.winner);
      cells[i].classList.toggle('win', Boolean(state.line && state.line.includes(i)));
    });
    if (state.winner === 'draw') statusEl.textContent = "It's a draw!";
    else if (state.winner) statusEl.textContent = `Player ${state.winner} wins!`;
    else statusEl.textContent = `Player ${state.next}'s turn`;
    scoreEl.X.textContent = score.X;
    scoreEl.O.textContent = score.O;
    scoreEl.draw.textContent = score.draw;
  }

  render();
})();
