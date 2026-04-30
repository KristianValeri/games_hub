import './buttons.css';

export function gamesButtons(onGameSelect) {
  let section = document.createElement('section');
  section.className = 'section_buttons';

  let btnRockPaperScissors = document.createElement('button');
  btnRockPaperScissors.className = 'button_games';
  btnRockPaperScissors.innerText = 'Rock Paper Scissors';
  btnRockPaperScissors.onclick = function () {
    onGameSelect('rockpaperscissors');
  };

  let btnTicTacToe = document.createElement('button');
  btnTicTacToe.className = 'button_games';
  btnTicTacToe.innerText = 'Tic Tac Toe';
  btnTicTacToe.onclick = function () {
    onGameSelect('tictactoe');
  };

  let btnHangman = document.createElement('button');
  btnHangman.className = 'button_games';
  btnHangman.innerText = 'Hangman';
  btnHangman.onclick = function () {
    onGameSelect('hangman');
  };

  section.appendChild(btnRockPaperScissors);
  section.appendChild(btnTicTacToe);
  section.appendChild(btnHangman);

  return section;
}
