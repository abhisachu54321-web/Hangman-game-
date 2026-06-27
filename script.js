// Expanded word bank with futuristic & tech-themed hints
const words = [
    { word: "APPLE", hint: "A fruit, or a tech giant fond of neat design." },
    { word: "COMPUTER", hint: "The silicon brain executing this entire simulation." },
    { word: "JAVASCRIPT", hint: "The programming language powering this very game." },
    { word: "HANGMAN", hint: "The ancient word-guessing game you are playing right now." },
    { word: "PROGRAM", hint: "A sequence of instructions code-named to execute a task." },
    { word: "KEYBOARD", hint: "Your primary peripheral interface for tactile input." },
    { word: "MONITOR", hint: "The matrix display beam emitting photons into your eyes." },
    { word: "MOUSE", hint: "A handheld point-and-click navigation device." },
    { word: "CODING", hint: "The art of turning specialized text into digital reality." },
    { word: "WEBSITE", hint: "A collection of interconnected web pages on the net." },
    { word: "LAPTOP", hint: "A portable clamshell computer station." },
    { word: "CYBERPUNK", hint: "High tech, low life aesthetic." },
    { word: "DATABASE", hint: "An organized structured storage vault for system data." },
    { word: "FIREWALL", hint: "A digital security barrier shielding against malicious intrusion." },
    { word: "ALGORITHM", hint: "A precise formulaic process used for problem solving." }
];

// Pick a random object from the array
let currentGameObject = words[Math.floor(Math.random() * words.length)];
let secretWord = currentGameObject.word;
let hintText = currentGameObject.hint;

let guessedLetters = [];
let wrongLetters = [];
let lives = 6;

// Elements caching
const wordDisplay = document.getElementById("word");
const hintDisplay = document.getElementById("hint"); // New element
const messageDisplay = document.getElementById("message");
const wrongLettersDisplay = document.getElementById("wrongLetters");
const livesDisplay = document.getElementById("lives");
const letterInput = document.getElementById("letterInput");

// Initialize Game
displayWord();
displayHint();

// Event Listener for pressing "Enter" inside the text box
letterInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        guessLetter();
    }
});

function displayHint() {
    hintDisplay.innerHTML = hintText;
}

function displayWord() {
    let display = "";
    for (let letter of secretWord) {
        if (guessedLetters.includes(letter)) {
            display += letter + " ";
        } else {
            display += "_ ";
        }
    }

    wordDisplay.innerHTML = display.trim();

    if (!display.includes("_")) {
        messageDisplay.innerHTML = "🏆 VICTORY CODE SECURED!";
        messageDisplay.style.color = "#39ff14"; 
        messageDisplay.style.textShadow = "0 0 10px #39ff14";
        letterInput.disabled = true;
    }
}

function guessLetter() {
    if (lives <= 0 || !wordDisplay.innerHTML.includes("_")) return;

    let letter = letterInput.value.toUpperCase().trim();
    letterInput.value = "";
    letterInput.focus();

    if (letter == "" || letter.length > 1) return;

    if (secretWord.includes(letter)) {
        if (!guessedLetters.includes(letter)) {
            guessedLetters.push(letter);
        }
    } else {
        if (!wrongLetters.includes(letter)) {
            wrongLetters.push(letter);
            lives--;
        }
    }

    wrongLettersDisplay.innerHTML = wrongLetters.length > 0 ? wrongLetters.join(", ") : "None";
    livesDisplay.innerHTML = lives;

    if (lives <= 2) {
        livesDisplay.style.color = "#ff0055";
        livesDisplay.style.textShadow = "0 0 10px #ff0055";
    }

    displayWord();

    if (lives <= 0) {
        messageDisplay.innerHTML = "💀 SYSTEM FAILURE. WORD WAS: " + secretWord;
        messageDisplay.style.color = "#ff0055"; 
        messageDisplay.style.textShadow = "0 0 10px #ff0055";
        letterInput.disabled = true;
    }
}

function restartGame() {
    location.reload();
}

function closeGame() {
    window.location.href = "index.html";
}