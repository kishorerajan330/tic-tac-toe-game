const X_CLASS = "X";
const O_CLASS = "O";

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

const cellElements = document.querySelectorAll("[data-cell]");
const board = document.getElementById("board");
const winningMessage = document.getElementById("winningMessage");
const winningMessageText = document.querySelector(
  "[data-winning-message-text]"
);
const restartButton = document.getElementById("restartButton");

let oTurn = false;
//github.com/kishorerajan330/tic-tac-toe-game.git
https://github.com/kishorerajan330/tic-tac-toe-game.git
https: startGame();
restartButton.addEventListener("click", startGame);

function startGame() {
  oTurn = false;
  cellElements.forEach((cell) => {
    cell.classList.remove(X_CLASS);
    cell.classList.remove(O_CLASS);

    cell.addEventListener("click", handleClick, { once: true });
  });
  winningMessage.classList.remove("show");
}

function handleClick(e) {
  const cell = e.target;
  const currentClass = oTurn ? O_CLASS : X_CLASS;
  cell.classList.add(currentClass);

  if (checkWin(currentClass)) {
    winningMessageText.innerText = `${currentClass} Wins!`;
    winningMessage.classList.add("show");
  } else if (isDraw()) {
    winningMessageText.innerText = "Draw!";
    winningMessage.classList.add("show");
  } else {
    oTurn = !oTurn;
  }
}

function isDraw() {
  return [...cellElements].every(
    (cell) =>
      cell.classList.contains(X_CLASS) || cell.classList.contains(O_CLASS)
  );
}

function checkWin(currentClass) {
  return WINNING_COMBINATIONS.some((combination) =>
    combination.every((index) =>
      cellElements[index].classList.contains(currentClass)
    )
  );
}
