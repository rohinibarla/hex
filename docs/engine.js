/*
 * =========================
 * ENGINE (generic, non-changing)
 * =========================
 *
 * Runs the falling-number game loop against whatever game is defined on
 * window.Game (see game_decimal_to_binary.js for the contract):
 *
 *   generateChallenge()                        -> challenge
 *   getPromptDisplay(challenge)                -> string shown falling
 *   getCorrectAnswer(challenge)                -> string expected answer
 *   isValidInputChar(key)                      -> boolean
 *   getMaxInputLength(challenge)               -> number (Infinity for unlimited)
 *   isInputComplete(inputBuffer, challenge)    -> boolean
 *
 * To make a new game, copy index.html, keep this file as-is, and write a
 * new game file implementing that contract.
 */

/* ---------- Constants ---------- */

const FALL_DURATION = 8000;      // ms for the number to reach the floor
const WRONG_DISPLAY_TIME = 300;  // ms the wrong answer stays red

/* ---------- State ---------- */

let currentChallenge = null;
let inputBuffer = "";

let gameRunning = false;
let isGameOver = false;

let animationId = null;
let startTime = null;
let wrongTimerId = null;
let locked = false;   // true while a wrong answer is being shown

/* ---------- DOM references ---------- */

const fallingNumberEl = document.getElementById("falling-number");
const typedBinaryEl = document.getElementById("typed-binary");
const gameOverEl = document.getElementById("game-over");

/* ---------- Game loop ---------- */

function startGame()
{
    isGameOver = false;
    gameOverEl.classList.remove("visible");
    startRound();
}

function startRound()
{
    stopFalling();
    clearInput();

    currentChallenge = window.Game.generateChallenge();

    fallingNumberEl.textContent = window.Game.getPromptDisplay(currentChallenge);
    fallingNumberEl.style.transform = "translateY(0px)";
    fallingNumberEl.classList.remove("hidden");

    gameRunning = true;
    startFalling();
}

function fallDistance()
{
    // Stop when the bottom edge of the number touches the bottom edge
    // of the viewport, rather than letting it slide off screen.
    return window.innerHeight - fallingNumberEl.offsetHeight;
}

function startFalling()
{
    startTime = null;
    animationId = requestAnimationFrame(step);
}

function step(timestamp)
{
    if (!gameRunning)
    {
        return;
    }

    if (startTime === null)
    {
        startTime = timestamp;
    }

    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / FALL_DURATION, 1);

    fallingNumberEl.style.transform =
        "translateY(" + (progress * fallDistance()) + "px)";

    if (progress >= 1)
    {
        animationId = null;
        endGame();
        return;
    }

    animationId = requestAnimationFrame(step);
}

function stopFalling()
{
    gameRunning = false;

    if (animationId !== null)
    {
        cancelAnimationFrame(animationId);
        animationId = null;
    }
}

function renderInput()
{
    typedBinaryEl.textContent = inputBuffer;
}

function clearInput()
{
    if (wrongTimerId !== null)
    {
        clearTimeout(wrongTimerId);
        wrongTimerId = null;
    }

    locked = false;
    inputBuffer = "";
    typedBinaryEl.classList.remove("wrong");
    renderInput();
}

function checkAnswer()
{
    if (inputBuffer === window.Game.getCorrectAnswer(currentChallenge))
    {
        handleCorrectAnswer();
    }
    else
    {
        handleWrongAnswer();
    }
}

function handleCorrectAnswer()
{
    fallingNumberEl.classList.add("hidden");
    stopFalling();
    clearInput();
    startRound();
}

function handleWrongAnswer()
{
    // The falling animation deliberately keeps running here.
    locked = true;
    typedBinaryEl.classList.add("wrong");

    wrongTimerId = setTimeout(function ()
    {
        wrongTimerId = null;
        clearInput();
    }, WRONG_DISPLAY_TIME);
}

function endGame()
{
    stopFalling();
    clearInput();

    isGameOver = true;
    fallingNumberEl.classList.add("hidden");
    gameOverEl.classList.add("visible");
}

function restartGame()
{
    startGame();
}

/* ---------- Keyboard handling ---------- */

function handleDigit(key)
{
    if (!gameRunning || locked)
    {
        return;
    }

    if (inputBuffer.length >= window.Game.getMaxInputLength(currentChallenge))
    {
        return;
    }

    inputBuffer += key;
    renderInput();
}

function handleEnter()
{
    if (isGameOver)
    {
        restartGame();
        return;
    }

    if (!gameRunning || locked)
    {
        return;
    }

    if (!window.Game.isInputComplete(inputBuffer, currentChallenge))
    {
        return;
    }

    checkAnswer();
}

function handleKeyDown(event)
{
    if (window.Game.isValidInputChar(event.key))
    {
        event.preventDefault();
        handleDigit(event.key);
        return;
    }

    if (event.key === "Enter")
    {
        event.preventDefault();
        handleEnter();
        return;
    }

    // Keep the page from scrolling on space / arrows.
    if (event.key === " " ||
        event.key === "ArrowUp" ||
        event.key === "ArrowDown" ||
        event.key === "PageUp" ||
        event.key === "PageDown")
    {
        event.preventDefault();
    }
}

/* ---------- Initialization ---------- */

document.addEventListener("keydown", handleKeyDown);

startGame();
