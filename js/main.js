// =====================
// Game Setup
// =====================
let gameName = "Guess The Word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = `${gameName} Game Created By sameh sherif`;

// =====================
// Game Settings
// =====================
let numbersOfTries = 6;
let currentTry = 1;
let numberOfHints = 2;

// =====================
// Words
// =====================
const words = ["apple", "mango", "peach", "grape", "lemon", "melon", "berry"];
let wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
let numbersOfLetters = wordToGuess.length;

console.log(wordToGuess);

// =====================
// Elements
// =====================
let messageArea = document.querySelector(".message");
const guessButton = document.querySelector(".check");
const getHintButton = document.querySelector(".hint");

document.querySelector(".hint span").innerHTML = numberOfHints;

// =====================
// Generate Inputs
// =====================
function generateInput() {
    const inputsContainer = document.querySelector(".inputs");

    for (let i = 1; i <= numbersOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<span>Try ${i}</span>`;

        if (i !== 1) tryDiv.classList.add("disabled-inputs");

        for (let j = 1; j <= numbersOfLetters; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.maxLength = 1;
            input.id = `guess-${i}-letter-${j}`;
            tryDiv.appendChild(input);
        }

        inputsContainer.appendChild(tryDiv);
    }

    const inputs = document.querySelectorAll("input");

    inputs.forEach((input, index) => {
        input.addEventListener("input", function () {
            this.value = this.value.toUpperCase();
            if (inputs[index + 1]) inputs[index + 1].focus();
        });

        input.addEventListener("keydown", function (event) {
            const currentIndex = Array.from(inputs).indexOf(event.target);

            if (event.key === "ArrowRight" && currentIndex + 1 < inputs.length) {
                inputs[currentIndex + 1].focus();
            }

            if (event.key === "ArrowLeft" && currentIndex - 1 >= 0) {
                inputs[currentIndex - 1].focus();
            }
        });
    });

    inputsContainer.children[0].children[1].focus();

    document.querySelectorAll(".disabled-inputs input").forEach(input => {
        input.disabled = true;
    });
}

// =====================
// Check Guess
// =====================
function handleGuesses() {
    let success = true;

    for (let i = 1; i <= numbersOfLetters; i++) {
        const inputField = document.querySelector(`#guess-${currentTry}-letter-${i}`);
        const letter = inputField.value.toLowerCase();
        const actual = wordToGuess[i - 1];

        inputField.classList.remove("yes-in-place", "not-in-place", "no");

        if (letter === actual) {
            inputField.classList.add("yes-in-place");
        } else if (wordToGuess.includes(letter) && letter !== "") {
            inputField.classList.add("not-in-place");
            success = false;
        } else {
            inputField.classList.add("no");
            success = false;
        }
    }

    if (success) {
        messageArea.innerHTML = `🎉 You Win! The word is <span>${wordToGuess}</span>`;

        if (numberOfHints === 2) {
            messageArea.innerHTML = `🔥 Perfect! No hints used!`;
        }

        document.querySelectorAll(".inputs > div")
            .forEach(div => div.classList.add("disabled-inputs"));

        guessButton.disabled = true;
        getHintButton.disabled = true;

        return;
    }

    if (currentTry < numbersOfTries) {
        document.querySelector(`.try-${currentTry}`)
            .classList.add("disabled-inputs");

        document.querySelectorAll(`.try-${currentTry} input`)
            .forEach(input => input.disabled = true);

        currentTry++;

        const nextTry = document.querySelector(`.try-${currentTry}`);
        nextTry.classList.remove("disabled-inputs");

        nextTry.querySelectorAll("input")
            .forEach(input => input.disabled = false);

        nextTry.querySelector("input").focus();
    } else {
        messageArea.innerHTML = `💀 Game Over! The word was <span>${wordToGuess}</span>`;
        guessButton.disabled = true;
        getHintButton.disabled = true;
    }
}

// =====================
// Hint System
// =====================
function getHint() {
    if (numberOfHints === 0) return;

    const enabledInputs = document.querySelectorAll(`.try-${currentTry} input`);
    const emptyInputs = Array.from(enabledInputs).filter(input => input.value === "");

    if (emptyInputs.length > 0) {
        const randomInput = emptyInputs[Math.floor(Math.random() * emptyInputs.length)];

        const index = Array.from(enabledInputs).indexOf(randomInput);

        if (wordToGuess[index]) {
            randomInput.value = wordToGuess[index].toUpperCase();
            randomInput.classList.add("yes-in-place");
        }
    }

    numberOfHints--;
    document.querySelector(".hint span").innerHTML = numberOfHints;

    if (numberOfHints === 0) {
        document.querySelector(".hint").disabled = true;
    }
}

// =====================
// Backspace
// =====================
document.addEventListener("keydown", function (event) {
    if (event.key === "Backspace") {
        const inputs = document.querySelectorAll("input:not([disabled])");
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);

        if (currentIndex > 0) {
            document.activeElement.value = "";
            inputs[currentIndex - 1].focus();
        }
    }
});

// =====================
// Events
// =====================
guessButton.addEventListener("click", handleGuesses);
getHintButton.addEventListener("click", getHint);

window.onload = generateInput;