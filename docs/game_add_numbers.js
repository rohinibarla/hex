/*
 * =========================
 * GAME: Addition of two numbers
 * =========================
 *
 * Implements the contract engine.js consumes (see game_decimal_to_binary.js
 * for the same contract applied to a different game).
 */

window.Game = (function ()
{
    const MIN_OPERAND = 1;
    const MAX_OPERAND = 20; // inclusive

    function randomOperand()
    {
        return MIN_OPERAND + Math.floor(Math.random() * (MAX_OPERAND - MIN_OPERAND + 1));
    }

    /* Produce the data for a new round. */
    function generateChallenge()
    {
        const a = randomOperand();
        const b = randomOperand();

        return {
            a: a,
            b: b,
            answer: String(a + b)
        };
    }

    /* What the falling element shows for this round. */
    function getPromptDisplay(challenge)
    {
        return challenge.a + " + " + challenge.b;
    }

    /* The exact string the user must type to be correct. */
    function getCorrectAnswer(challenge)
    {
        return challenge.answer;
    }

    /* Whether a keyboard key should be accepted into the input buffer. */
    function isValidInputChar(key)
    {
        return key.length === 1 && key >= "0" && key <= "9";
    }

    /* No cap on the number of digits typed. */
    function getMaxInputLength()
    {
        return Infinity;
    }

    /* Enter validates whatever has been typed, as long as it's non-empty. */
    function isInputComplete(inputBuffer)
    {
        return inputBuffer.length > 0;
    }

    return {
        generateChallenge: generateChallenge,
        getPromptDisplay: getPromptDisplay,
        getCorrectAnswer: getCorrectAnswer,
        isValidInputChar: isValidInputChar,
        getMaxInputLength: getMaxInputLength,
        isInputComplete: isInputComplete
    };
})();
