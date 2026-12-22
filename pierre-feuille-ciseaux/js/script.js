const WINNING_SCORE = 5;
const emojis = { pierre: "✊", feuille: "✋", ciseaux: "✌️" };
const beats = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" }; // clé bat valeur

const playerScoreEl = document.getElementById("score-player");
const computerScoreEl = document.getElementById("score-computer");
const messageEl = document.getElementById("message");
const historyEl = document.getElementById("history");
const choiceButtons = document.querySelectorAll("[data-choice]");
const resetButton = document.getElementById("reset");

let playerScore = 0;
let computerScore = 0;

function computerChoice() {
  const options = Object.keys(beats);
  return options[Math.floor(Math.random() * options.length)];
}

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = "message " + type;
  void messageEl.offsetWidth; // relance l'animation CSS
  messageEl.classList.add("pop");
}

function addHistory(player, computer, outcome) {
  const item = document.createElement("li");
  item.textContent = `${emojis[player]} contre ${emojis[computer]} : ${outcome}`;
  historyEl.prepend(item);
}

function play(player) {
  const computer = computerChoice();
  let outcome;

  if (player === computer) {
    outcome = "égalité";
    showMessage(`Égalité : vous avez tous les deux choisi ${player}.`, "");
  } else if (beats[player] === computer) {
    outcome = "gagné";
    playerScore++;
    showMessage(`Gagné ! ${player} bat ${computer}.`, "win");
  } else {
    outcome = "perdu";
    computerScore++;
    showMessage(`Perdu… ${computer} bat ${player}.`, "lose");
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  addHistory(player, computer, outcome);
  checkEnd();
}

function checkEnd() {
  if (playerScore < WINNING_SCORE && computerScore < WINNING_SCORE) return;
  const won = playerScore > computerScore;
  showMessage(won ? "Vous gagnez la partie !" : "L'ordinateur gagne la partie.", won ? "win" : "lose");
  choiceButtons.forEach((button) => (button.disabled = true));
}

function reset() {
  playerScore = 0;
  computerScore = 0;
  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  historyEl.textContent = "";
  messageEl.className = "message";
  messageEl.textContent = "Faites votre choix.";
  choiceButtons.forEach((button) => (button.disabled = false));
}

choiceButtons.forEach((button) =>
  button.addEventListener("click", () => play(button.dataset.choice))
);
resetButton.addEventListener("click", reset);
