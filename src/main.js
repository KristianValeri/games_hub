import './style.css'
import { gamesButtons } from './components/buttons/gamesButtons'
import { loadRockPaperScissors } from './components/RockPaperScissors/rock-paper-scissors'
import { loadTic } from './components/TicTacToe/tic-tac-toe'
import { loadHangman } from './components/Hangman/hangman'

const main = document.getElementById('app')

const header = document.createElement('header')
header.className = 'games_header'
document.body.insertBefore(header, document.body.firstChild)

function renderGame(game) {
  localStorage.setItem('game', game)
  main.innerHTML = ''

  if (game === 'rockpaperscissors') {
    main.appendChild(loadRockPaperScissors())
    return
  }

  if (game === 'tictactoe') {
    main.appendChild(loadTic())
    return
  }

  if (game === 'hangman') {
    main.appendChild(loadHangman())
    return
  }
}

header.appendChild(gamesButtons(renderGame))

const selectedGame = localStorage.getItem('game') || 'rockpaperscissors'
renderGame(selectedGame)

