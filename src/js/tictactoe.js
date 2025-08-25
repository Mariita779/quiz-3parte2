
const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "x";
let boardState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleClick(e) {
  const index = e.target.dataset.index;

  if (boardState[index] !== "" || !gameActive) return;

  boardState[index] = currentPlayer;
  e.target.classList.add(currentPlayer);
  e.target.textContent = currentPlayer.toUpperCase();

  if (checkWinner()) {
    statusText.textContent = `¡${currentPlayer.toUpperCase()} gana! 🎉`;
    gameActive = false;
    return;
  }

  if (!boardState.includes("")) {
    statusText.textContent = "¡Empate!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "x" ? "o" : "x";
  statusText.textContent = `Turno de ${currentPlayer.toUpperCase()}`;
}

function checkWinner() {
  return winningCombos.some(combo => {
    return combo.every(index => boardState[index] === currentPlayer);
  });
}

function restartGame() {
  boardState = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "x";
  gameActive = true;
  statusText.textContent = `Turno de X`;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o");
  });
}

cells.forEach(cell => cell.addEventListener("click", handleClick));

statusText.textContent = `Turno de ${currentPlayer.toUpperCase()}`;

