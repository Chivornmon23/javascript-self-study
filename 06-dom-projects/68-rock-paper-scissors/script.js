const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
const limitDisplay = document.getElementById("limitDisplay");
const choiceButtons = document.querySelectorAll(".choice-btn");

const limitModal = document.getElementById("limitModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const viewPlansBtn = document.getElementById("viewPlansBtn");

function getSavedLimit() {
    const raw = localStorage.getItem("rpsLimit");
    const parsed = raw === null ? 5 : Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 5;
}

let limit = getSavedLimit();
let playerScore = 0;
let computerScore = 0;

limitDisplay.textContent = String(limit);
setChoicesDisabled(limit <= 0);

function setChoicesDisabled(disabled) {
    for (const btn of choiceButtons) {
        btn.disabled = disabled;
    }
}

function showLimitModal() {
    limitModal.hidden = false;
}

function playGame(playerChoice) {
    if (limit <= 0) {
        setChoicesDisabled(true);
        showLimitModal();
        return;
    }

    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerChoice === computerChoice) {
        result = "IT'S A TIE!";
    } else {
        switch (playerChoice) {
            case "rock":
                result = (computerChoice === "scissors") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "scissors":
                result = (computerChoice === "paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }

    playerDisplay.textContent = `Player: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greenText", "redText");

    switch (result) {
        case "YOU WIN!":
            resultDisplay.classList.add("greenText");
            playerScore++;
            limit--;
            break;
        case "YOU LOSE!":
            resultDisplay.classList.add("redText");
            computerScore++;
            limit--;
            break;
    }

    playerScoreDisplay.textContent = String(playerScore);
    computerScoreDisplay.textContent = String(computerScore);
    limitDisplay.textContent = String(limit);
    localStorage.setItem("rpsLimit", String(limit));

    if (limit <= 0) {
        setChoicesDisabled(true);
        showLimitModal();
    }
}

closeModalBtn.addEventListener("click", () => {
    limitModal.hidden = true;
});

viewPlansBtn.addEventListener("click", () => {
    limitModal.hidden = true;
    window.location.href = "plans.html";
});