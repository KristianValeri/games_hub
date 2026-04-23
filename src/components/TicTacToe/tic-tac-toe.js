// Tic Tac Toe — Player (green) vs IA (red, random moves).
// The board is fully recreated on every reset to avoid stale DOM state.
// A generation counter invalidates any pending setTimeout from previous rounds,
// preventing the IA or player from moving after a fast reset.
import './tic-tac-toe.css';

const USER_COLOR = 'rgb(34, 201, 34)';
const IA_COLOR = 'rgb(255, 0, 0)';
const DEFAULT_COLOR = 'white';

const CELL_COLORS = { user: USER_COLOR, ia: IA_COLOR, null: DEFAULT_COLOR };

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(boardState) {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (
      boardState[a] !== null &&
      boardState[a] === boardState[b] &&
      boardState[b] === boardState[c]
    ) {
      return boardState[a];
    }
  }
  return null;
}

function checkTie(boardState) {
  return boardState.every((cell) => cell !== null);
}

function getRandomFreeIndex(boardState) {
  const free = boardState
    .map((cell, i) => (cell === null ? i : null))
    .filter((i) => i !== null);
  return free.length === 0 ? null : free[Math.floor(Math.random() * free.length)];
}

function disableAll(buttons) {
  buttons.forEach((b) => { b.disabled = true; });
}

export function loadTic() {
  const container = document.createElement('div');
  container.className = 'tic_tac_toe_container';

  const messageDisplay = document.createElement('p');
  messageDisplay.className = 'ttt_message';

  const section = document.createElement('section');
  section.className = 'tic_tac_toe_section';

  const resetButton = document.createElement('button');
  resetButton.textContent = 'Reiniciar';
  resetButton.className = 'ttt_reset';
  resetButton.style.display = 'none';

  let generation = 0;

  function createBoard() {
    section.innerHTML = '';
    const gen = generation;
    const boardState = Array(9).fill(null);

    function setCellColor(button, owner) {
      button.style.backgroundColor = CELL_COLORS[owner] ?? DEFAULT_COLOR;
    }

    for (let i = 0; i < 9; i++) {
      const button = document.createElement('button');
      button.className = 'tic_tac_toe_buttons';
      button.style.backgroundColor = DEFAULT_COLOR;

      button.onclick = function () {
        if (button.disabled || generation !== gen) return;

        const buttons = section.querySelectorAll('.tic_tac_toe_buttons');
        messageDisplay.textContent = '';

        boardState[i] = 'user';
        setCellColor(button, 'user');
        button.disabled = true;

        if (checkWinner(boardState)) {
          messageDisplay.textContent = 'Player won the game!';
          disableAll(buttons);
          resetButton.style.display = 'block';
          return;
        }
        if (checkTie(boardState)) {
          messageDisplay.textContent = "It's a tie!";
          disableAll(buttons);
          resetButton.style.display = 'block';
          return;
        }

        disableAll(buttons);

        const freeIndex = getRandomFreeIndex(boardState);
        if (freeIndex !== null) {
          boardState[freeIndex] = 'ia';
          setCellColor(buttons[freeIndex], 'ia');
          buttons[freeIndex].disabled = true;
        }

        setTimeout(() => {
          if (generation !== gen) return;

          if (checkWinner(boardState)) {
            messageDisplay.textContent = 'IA won the game!';
            disableAll(buttons);
            resetButton.style.display = 'block';
            return;
          }
          if (checkTie(boardState)) {
            messageDisplay.textContent = "It's a tie!";
            disableAll(buttons);
            resetButton.style.display = 'block';
            return;
          }

          buttons.forEach((b, idx) => {
            if (boardState[idx] === null) b.disabled = false;
          });
        }, 300);
      };

      section.appendChild(button);
    }
  }

  resetButton.onclick = function () {
    generation++;
    messageDisplay.textContent = '';
    resetButton.style.display = 'none';
    createBoard();
  };

  createBoard();

  container.appendChild(messageDisplay);
  container.appendChild(section);
  container.appendChild(resetButton);

  return container;
}
