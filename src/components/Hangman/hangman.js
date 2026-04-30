import './hangman.css'

const wordsAvailable = [
  'javascript',
  'python',
  'casa',
  'programacion',
  'desarrollo',
  'hangman',
  'juego',
  'computadora'
]

function getMaskedWord(secretWord, letters) {
  return secretWord
    .split('')
    .map((letter) => (letters.includes(letter) ? letter : '_'))
    .join(' ')
}

function includeInSecretWord(secretWord, letter) {
  return secretWord.includes(letter)
}

function checkWin(secretWord, letters) {
  return secretWord.split('').every((letter) => letters.includes(letter))
}

export function loadHangman() {
  const section = document.createElement('section')
  section.className = 'hangman_section'

  const winsDisplay = document.createElement('div')
  winsDisplay.className = 'hangman_wins'
  let wins = parseInt(localStorage.getItem('hangman_wins')) || 0
  winsDisplay.textContent = 'Victorias: ' + wins

  const resetWinsBtn = document.createElement('button')
  resetWinsBtn.textContent = 'Resetear victorias'
  resetWinsBtn.className = 'reset_button'
  resetWinsBtn.onclick = function () {
    localStorage.removeItem('hangman_wins')
    wins = 0
    winsDisplay.textContent = 'Victorias: 0'
  }

  const wordDisplay = document.createElement('b')
  wordDisplay.textContent = ''

  const lettersDisplay = document.createElement('b')
  lettersDisplay.textContent = ''

  const input = document.createElement('input')
  input.type = 'text'
  input.maxLength = 1

  const hangmanDrawing = document.createElement('div')
  hangmanDrawing.className = 'hangman_drawing'

  const resetButton = document.createElement('button')
  resetButton.textContent = 'Jugar de nuevo'
  resetButton.className = 'hangman_reset'
  resetButton.style.display = 'none'

  let secretWord = ''
  let guessedLetters = []
  let userFails = 0

  function initializeGame() {
    secretWord =
      wordsAvailable[Math.floor(Math.random() * wordsAvailable.length)]
    guessedLetters = []
    userFails = 0
    input.disabled = false
    input.value = ''
    resetButton.style.display = 'none'
    wordDisplay.textContent = getMaskedWord(secretWord, guessedLetters)
    lettersDisplay.textContent = ''
    updateHangmanDrawing(0)
  }

  resetButton.onclick = function () {
    initializeGame()
  }

  function updateHangmanDrawing(fails) {
    const stages = [
      // 0 fallos - solo la horca
      `
  +---+
  |   |
      |
      |
      |
      |
=========`,
      // 1 fallo - cabeza
      `
  +---+
  |   |
  O   |
      |
      |
      |
=========`,
      // 2 fallos - cuerpo
      `
  +---+
  |   |
  O   |
  |   |
      |
      |
=========`,
      // 3 fallos - un brazo
      `
  +---+
  |   |
  O   |
 /|   |
      |
      |
=========`,
      // 4 fallos - dos brazos
      `
  +---+
  |   |
  O   |
 /|\\ |
      |
      |
=========`,
      // 5 fallos - una pierna
      `
  +---+
  |   |
  O   |
 /|\\ |
 /    |
      |
=========`,
      // 6 fallos - muerte
      `
  +---+
  |   |
  O   |
 /|\\ |
 / \\ |
      |
=========`
    ]
    hangmanDrawing.textContent = stages[fails] || stages[0]
  }

  initializeGame()

  input.onkeydown = function (event) {
    if (event.key !== 'Enter') return
    const letter = input.value.toLowerCase()

    if (letter && !guessedLetters.includes(letter)) {
      if (includeInSecretWord(secretWord, letter)) {
        guessedLetters.push(letter)
        wordDisplay.textContent = getMaskedWord(secretWord, guessedLetters)
        lettersDisplay.textContent = guessedLetters.join(', ')
      } else {
        guessedLetters.push(letter)
        lettersDisplay.textContent = guessedLetters.join(', ')
        userFails++
        updateHangmanDrawing(userFails)

        if (userFails >= 6) {
          wordDisplay.textContent = 'GAME OVER! La palabra era: ' + secretWord
          input.disabled = true
          resetButton.style.display = 'block'
        }
      }

      if (checkWin(secretWord, guessedLetters)) {
        wordDisplay.textContent = 'YOU WIN! ' + secretWord
        input.disabled = true
        resetButton.style.display = 'block'
        wins++
        localStorage.setItem('hangman_wins', wins)
        winsDisplay.textContent = 'Victorias: ' + wins
      }
    }

    input.value = ''
  }

  section.appendChild(winsDisplay)
  section.appendChild(resetWinsBtn)
  section.appendChild(wordDisplay)
  section.appendChild(input)
  section.appendChild(hangmanDrawing)
  section.appendChild(resetButton)
  section.appendChild(lettersDisplay)

  return section
}
