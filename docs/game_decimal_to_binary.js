/*
 * =========================
 * GAME: Decimal -> Binary
 * =========================
 *
 * Defines the contract that engine.js consumes. Every function here is
 * the only thing that needs to change to turn this into a different game
 * (e.g. addition of two numbers) while reusing engine.js as-is.
 */

window.Game = (function ()
{
    const BIT_COUNT = 4;
    const MAX_NUMBER = 16; // exclusive upper bound => 0..15

    function toBinary(value)
    {
        return value.toString(2).padStart(BIT_COUNT, "0");
    }

    /* Produce the data for a new round. */
    function generateChallenge()
    {
        const value = Math.floor(Math.random() * MAX_NUMBER);

        return {
            value: value,
            answer: toBinary(value)
        };
    }

    /* What the falling element shows for this round. */
    function getPromptDisplay(challenge)
    {
        return String(challenge.value);
    }

    /* The exact string the user must type to be correct. */
    function getCorrectAnswer(challenge)
    {
        return challenge.answer;
    }

    /* Whether a keyboard key should be accepted into the input buffer. */
    function isValidInputChar(key)
    {
        return key === "0" || key === "1";
    }

    /* Largest number of characters the input buffer may hold. */
    function getMaxInputLength(challenge)
    {
        return getCorrectAnswer(challenge).length;
    }

    /* Whether the current input buffer is ready to be submitted on Enter. */
    function isInputComplete(inputBuffer, challenge)
    {
        return inputBuffer.length === getCorrectAnswer(challenge).length;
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
