let secretNumber;
let maxNumber = 100;
let gamesPlayed = 0;
let gamesWon = 0;
let expLevel = 0;
let attempts = 0;
const maxAttempts = 10;
let roundEnded = false;

const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const feedbackTitle = document.getElementById("feedbackTitle");
const rangeText = document.getElementById("rangeText");
const backBtn = document.getElementById("backBtn");

function startGame() {
  document.querySelectorAll(".menu").forEach(menu => menu.classList.add("hidden"));
  document.getElementById("gameContainer").classList.remove("hidden");
  setDifficulty();
  resetGame();
}

function openSettings() {
  document.getElementById("startMenu").classList.add("hidden");
  document.getElementById("settingsMenu").classList.remove("hidden");
}

function openStats() {
  updateStatsDisplay();
  document.getElementById("startMenu").classList.add("hidden");
  document.getElementById("statsMenu").classList.remove("hidden");
}

function backToStart() {
  document.querySelectorAll(".menu, .game-container").forEach(menu => menu.classList.add("hidden"));
  document.getElementById("startMenu").classList.remove("hidden");
}

function setDifficulty() {
  const difficulty = document.getElementById("difficulty").value;
  if (difficulty === "easy") maxNumber = 50;
  else if (difficulty === "medium") maxNumber = 100;
  else maxNumber = 200;

  rangeText.innerHTML = `Guess a number between <strong>1</strong> and <strong>${maxNumber}</strong>`;
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * maxNumber) + 1;
  attempts = 0;
  roundEnded = false;
  feedbackTitle.textContent = "";
  feedbackTitle.style.opacity = 0;
  document.getElementById("guessInput").value = "";
  guessBtn.disabled = false;
  restartBtn.classList.add("hidden");
}

function updateStatsDisplay() {
  document.getElementById("expLevel").textContent = expLevel;
  document.getElementById("gamesPlayed").textContent = gamesPlayed;
  document.getElementById("gamesWon").textContent = gamesWon;
}

function updateLocalStorage() {
  localStorage.setItem("gamesPlayed", gamesPlayed);
  localStorage.setItem("gamesWon", gamesWon);
  localStorage.setItem("expLevel", expLevel);
}

function loadStats() {
  gamesPlayed = parseInt(localStorage.getItem("gamesPlayed")) || 0;
  gamesWon = parseInt(localStorage.getItem("gamesWon")) || 0;
  expLevel = parseInt(localStorage.getItem("expLevel")) || 0;
}

function showFeedback(message) {
  feedbackTitle.textContent = message;
  feedbackTitle.style.opacity = 1;
  clearTimeout(feedbackTitle.fadeTimeout);
  feedbackTitle.fadeTimeout = setTimeout(() => {
    feedbackTitle.style.opacity = 0;
  }, 3000);
}

guessBtn.addEventListener("click", () => {
  if (roundEnded) return;

  const guess = parseInt(document.getElementById("guessInput").value);
  if (isNaN(guess) || guess < 1 || guess > maxNumber) {
    showFeedback(`Enter a number between 1 and ${maxNumber}`);
    return;
  }

  attempts++;

  if (guess === secretNumber) {
    showFeedback("Correct! You win.");
    gamesPlayed++;
    gamesWon++;
    if (gamesWon % 2 === 0) expLevel++;
    endRound();
  } else if (attempts >= maxAttempts) {
    showFeedback(`Out of attempts. You lose. Number was ${secretNumber}`);
    gamesPlayed++;
    endRound();
  } else if (guess < secretNumber) {
    showFeedback("Too low");
  } else {
    showFeedback("Too high");
  }

  updateLocalStorage();
});

function endRound() {
  roundEnded = true;
  guessBtn.disabled = true;
  restartBtn.classList.remove("hidden");
}

restartBtn.addEventListener("click", () => {
  resetGame();
});

backBtn.addEventListener("click", () => {
  backToStart();
});

loadStats();