# Binary Falling Numbers — Implementation Specification

## 1. Objective

Build a **fullscreen browser game** in a single standalone HTML file.

The game displays a decimal number between **0 and 15** falling from the top of the screen. Before the number reaches the bottom, the player must enter its **4-bit binary representation**.

Example:

```text
Decimal: 10

Player must type:
1010
```

The game is designed as a fast mental-math / binary-conversion exercise.

---

## 2. Application Structure

The deliverable must be a single:

```text
index.html
```

The HTML must contain:

```text
HTML structure
    ↓
CSS section
    ↓
JavaScript section
```

### CSS

All CSS must be contained together in one clearly marked section:

```html
<style>
    /* ALL CSS HERE */
</style>
```

### JavaScript

All JavaScript must be contained together in one clearly marked section:

```html
<script>
    // ALL JAVASCRIPT HERE
</script>
```

No external JavaScript or CSS dependencies.

The application must work by opening `index.html` directly in a browser.

---

# 3. Screen Design

The application is a **true fullscreen game**.

Nothing unrelated to the game should be visible.

Do not display:

- Header
- Footer
- Navigation
- Instructions panel
- Score panel
- Buttons during gameplay
- Text labels
- Menus
- Borders
- Browser-like UI inside the application

The screen should essentially contain only:

1. The falling decimal number
2. The player's typed binary digits as a large background element

---

# 4. Falling Number

At the beginning of each round:

1. Generate a random integer from **0 through 15**, inclusive.
2. Display it at the top of the screen.
3. Animate it vertically toward the bottom.

Valid numbers:

```text
0
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
```

The number must be displayed as a **decimal number**.

Example:

```text
        13



                    0101
```

The falling number should be visually prominent.

---

# 5. Binary Representation

Every number must be represented using **exactly 4 bits**.

The conversion must therefore use zero-padding.

Examples:

| Decimal | Binary |
|---:|:---:|
| 0 | `0000` |
| 1 | `0001` |
| 2 | `0010` |
| 3 | `0011` |
| 4 | `0100` |
| 5 | `0101` |
| 6 | `0110` |
| 7 | `0111` |
| 8 | `1000` |
| 9 | `1001` |
| 10 | `1010` |
| 11 | `1011` |
| 12 | `1100` |
| 13 | `1101` |
| 14 | `1110` |
| 15 | `1111` |

Implementation:

```javascript
number.toString(2).padStart(4, "0")
```

---

# 6. Keyboard Input

The game must respond to keyboard input.

Only these keys are meaningful during normal gameplay:

```text
0
1
Enter
```

The player enters the four binary digits sequentially.

Example for decimal `13`:

```text
Player presses:

1
1
0
1
Enter
```

The currently typed value must immediately appear on the screen.

---

# 7. Background Input Display

Whatever the player is currently typing must be displayed **very large in the background**, filling a substantial portion of the screen.

Example:

```text
                  13


             110


```

The typed digits should be visually behind the falling number.

The input should be:

- Very large
- Centered horizontally
- Visually secondary to the falling number
- Low-opacity / background-like
- Clearly readable

The input must update after every keypress.

For example:

```text
User presses 1

                  13

                  1
```

Then:

```text
User presses 0

                  13

                 10
```

Then:

```text
User presses 1

                  13

                 101
```

Then:

```text
User presses 0

                  13

                1010
```

---

# 8. Four-Digit Rule

The player must enter **exactly four binary digits** before pressing `Enter`.

The application must not accept:

```text
1
10
101
```

as a completed answer.

`Enter` only performs validation when exactly four digits have been entered.

If the player has entered fewer than four digits and presses `Enter`, nothing should be accepted as a correct answer.

Optionally, the application may provide a subtle visual indication that four digits are required.

---

# 9. Correct Answer

When the user presses `Enter` after entering four digits:

```text
typedBinary === correctBinary
```

If the answer is correct:

1. The falling number disappears immediately.
2. The typed binary value disappears.
3. The current animation stops.
4. A new random number is generated.
5. The new number starts falling from the top.
6. The input buffer is reset to empty.

Example:

```text
Current number:

13

User enters:

1101

Enter

        ↓

Correct

        ↓

13 disappears

        ↓

New number appears
```

There should be no need to click anything to continue.

---

# 10. Incorrect Answer

If the player presses `Enter` with the wrong four-bit value:

1. The typed binary value must turn **RED**.
2. The incorrect value should remain visible briefly.
3. The input buffer must then be cleared.
4. The player must start entering the answer again.
5. The falling number continues moving toward the bottom.

Example:

```text
Falling number:

        13


        1011
```

User presses:

```text
Enter
```

Because `1011` is incorrect:

```text
        13


        1011
```

The `1011` display becomes red.

Then:

```text
        13


        [empty]
```

The player can enter:

```text
1101
```

again.

---

# 11. Important Incorrect-Answer Behavior

An incorrect answer **must not reset the falling number**.

The same number remains active.

Example:

```text
Number = 13

Player:
1111 + Enter

Wrong

Player:
1101 + Enter

Correct
```

The player gets another opportunity as long as the number has not reached the floor.

---

# 12. Falling Number Reaches the Floor

If the falling number reaches the bottom of the screen before the correct answer is submitted:

```text
GAME OVER
```

The game must stop.

The current number and input should no longer be active.

The game should provide a way to start again.

Because the normal gameplay screen must contain nothing except the game itself, the restart state can simply show a minimal centered:

```text
GAME OVER

Press Enter to restart
```

No permanent UI controls are required.

---

# 13. Restart

When the game is over:

```text
Enter
```

must restart the game.

Restart process:

```text
GAME OVER
    ↓
Press Enter
    ↓
Reset game state
    ↓
Generate number 0–15
    ↓
Clear input
    ↓
Start falling
```

---

# 14. Game State

The JavaScript should maintain explicit game state.

Suggested state:

```javascript
let currentNumber = 0;
let correctBinary = "";
let inputBuffer = "";

let gameRunning = false;
let gameOver = false;

let animationId = null;
```

Additional state may be added if required.

---

# 15. Falling Animation

Use browser animation APIs rather than repeatedly changing the position with arbitrary `setTimeout()` calls.

Preferred implementation:

```javascript
requestAnimationFrame()
```

The falling animation should be based on elapsed time rather than frame count.

Conceptually:

```text
startTime
    ↓
elapsedTime
    ↓
progress
    ↓
vertical position
```

This ensures the falling speed is reasonably consistent across different display refresh rates.

---

# 16. Falling Position

The number should start near the top:

```text
Y = top of viewport
```

and finish near the bottom:

```text
Y = bottom of viewport
```

The exact distance should account for the height of the number so that the number visually reaches the floor rather than disappearing below the screen.

---

# 17. Falling Duration

The falling duration should be configurable through a single JavaScript constant.

Example:

```javascript
const FALL_DURATION = 8000;
```

This means the number takes approximately 8 seconds to reach the floor.

Do not scatter timing values throughout the code.

A future difficulty system should be able to change this value easily.

---

# 18. Input Handling

Use one global keyboard event listener:

```javascript
document.addEventListener("keydown", handleKeyDown);
```

The handler should distinguish between:

```text
0
1
Enter
```

### Binary digit

If the key is `0` or `1`:

```javascript
inputBuffer += event.key;
```

provided the buffer currently contains fewer than four digits.

### Enter

If the key is `Enter`:

```text
game over?
    → restart

otherwise
    → validate input
```

---

# 19. Prevent More Than Four Digits

Once four digits have been entered:

```text
inputBuffer.length === 4
```

additional `0` or `1` keys must be ignored until:

```text
Enter
```

is pressed.

This prevents the input from becoming:

```text
10101
```

---

# 20. Validation

Validation should be simple and explicit.

Conceptually:

```javascript
if (inputBuffer === correctBinary)
{
    handleCorrectAnswer();
}
else
{
    handleWrongAnswer();
}
```

Do not convert the input to decimal just to compare it.

The game is specifically testing whether the user knows the correct 4-bit representation.

---

# 21. DOM Structure

Keep the DOM minimal.

Suggested structure:

```html
<body>
    <main id="game">
        <div id="falling-number"></div>
        <div id="typed-binary"></div>
        <div id="game-over"></div>
    </main>

    <style>
        /* All CSS */
    </style>

    <script>
        // All JavaScript
    </script>
</body>
```

The exact structure may differ, but unnecessary DOM elements should be avoided.

---

# 22. Fullscreen Layout

The application should occupy the entire viewport.

CSS requirements:

```css
html,
body
{
    width: 100%;
    height: 100%;
    margin: 0;
}
```

The game container should use:

```css
width: 100vw;
height: 100vh;
overflow: hidden;
```

The page must not scroll.

---

# 23. Visual Layering

Use CSS positioning to create two visual layers.

Conceptually:

```text
┌─────────────────────────────────────┐
│                                     │
│              13                     │ ← falling number
│                                     │
│                                     │
│             1010                    │ ← background input
│                                     │
│                                     │
└─────────────────────────────────────┘
```

The typed binary should occupy the background layer.

The falling number should be above it.

Suggested layering:

```css
#typed-binary
{
    position: fixed;
    z-index: 1;
}

#falling-number
{
    position: fixed;
    z-index: 2;
}
```

---

# 24. Input Visual State

The typed input should have at least two states:

### Normal

```text
inputBuffer
```

shown using the normal background/input styling.

### Wrong

```text
inputBuffer
```

shown in red.

Example CSS concept:

```css
.wrong
{
    color: red;
}
```

The wrong state should automatically return to the normal state when the buffer is cleared.

---

# 25. Wrong Answer Timing

The wrong answer should be visible long enough for the player to recognize the mistake.

Suggested constant:

```javascript
const WRONG_DISPLAY_TIME = 300;
```

After that:

```text
wrong display
    ↓
clear input
    ↓
normal input state
```

The falling animation must continue during this period.

Do not pause the falling number.

---

# 26. Starting the Game

When the HTML page loads:

```text
Page loads
    ↓
Initialize game
    ↓
Generate random number
    ↓
Calculate 4-bit binary
    ↓
Clear input
    ↓
Start falling animation
```

The user should be able to start playing immediately.

No Start button.

---

# 27. Random Number Generation

Use:

```javascript
Math.floor(Math.random() * 16)
```

This produces:

```text
0–15
```

inclusive.

Do not use:

```javascript
Math.random() * 15
```

because that would exclude 15.

---

# 28. Separation of Responsibilities

The JavaScript should be organized into small functions.

Suggested functions:

```javascript
startGame()
generateNumber()
startRound()
startFalling()
handleKeyDown()
handleDigit()
handleEnter()
checkAnswer()
handleCorrectAnswer()
handleWrongAnswer()
gameOver()
restartGame()
clearInput()
```

The exact names are not mandatory, but responsibilities should be separated.

Avoid putting the entire game inside one large function.

---

# 29. Suggested Execution Flow

```text
                    PAGE LOAD
                        │
                        ▼
                   startGame()
                        │
                        ▼
                  startRound()
                        │
                        ├── Generate 0–15
                        │
                        ├── Convert to 4-bit binary
                        │
                        ├── Clear input
                        │
                        └── Start falling
                                │
                                ▼
                         USER TYPES 0/1
                                │
                                ▼
                         Update display
                                │
                                ▼
                         Four digits?
                          │          │
                         NO         YES
                          │          │
                          │       Wait for Enter
                          │          │
                          │          ▼
                          │      Check answer
                          │       /          \
                          │   Correct       Wrong
                          │      │             │
                          │      ▼             ▼
                          │   New round    Red briefly
                          │                    │
                          │                    ▼
                          │                Clear input
                          │                    │
                          └────────────────────┘
                                │
                                ▼
                       Number reaches floor
                                │
                                ▼
                            GAME OVER
                                │
                                ▼
                         Press Enter
                                │
                                ▼
                           New game
```

---

# 30. Edge Cases

The implementation must handle:

### Enter before four digits

Do not validate as a completed answer.

### More than four binary digits

Ignore additional `0`/`1` input.

### Non-binary keys

Ignore all keys except:

```text
0
1
Enter
```

### Enter immediately after a correct answer

The old round must not accidentally be validated again.

### Enter during wrong-answer animation

Avoid multiple simultaneous validation timers.

### Number reaches floor while input is being typed

Immediately end the game.

### Multiple animation loops

Only one `requestAnimationFrame` loop may control the current falling number.

---

# 31. Accessibility / Browser Behavior

The game is keyboard-first.

The application should:

- Work without a mouse
- Not require clicking an input field
- Not depend on a visible `<input>` element
- Prevent accidental page scrolling caused by keyboard interaction
- Keep keyboard focus on the game

The browser should not scroll when `Enter`, `0`, or `1` are pressed.

---

# 32. Performance

The game should use:

```text
requestAnimationFrame
```

for animation.

Avoid:

```text
setInterval()
```

for frame-by-frame animation.

The DOM should be updated only when necessary.

No frameworks are required.

No external libraries are required.

---

# 33. No External Dependencies

The final application must work with:

```text
index.html
```

alone.

Do not require:

```text
npm
node
React
Vue
jQuery
Bootstrap
external CSS
external JS
external fonts
```

The game should run by simply opening the HTML file in a modern browser.

---

# 34. Code Organization

The final HTML should have clearly separated sections:

```html
<!DOCTYPE html>
<html>
<head>
    ...
    <style>
        /*
         * =========================
         * CSS
         * =========================
         */

        ...
    </style>
</head>

<body>

    <!-- Minimal HTML -->

    <script>
        /*
         * =========================
         * JAVASCRIPT
         * =========================
         */

        // Constants
        // State
        // DOM references
        // Game functions
        // Keyboard handling
        // Initialization
    </script>

</body>
</html>
```

Keep **all CSS together** and **all JavaScript together**.

---

# 35. Future Extension Points

The initial implementation should be simple, but the code should make these features easy to add later:

- Increasing falling speed
- Levels
- Score
- Lives
- Streak counter
- Sound effects
- Different number ranges
- Negative numbers
- 8-bit numbers
- Decimal → hexadecimal
- Binary → decimal
- Difficulty modes
- High score
- Mobile/touch support

These features should **not** be implemented in the first version unless specifically requested.

---

# 36. Acceptance Criteria

The implementation is complete when all of the following are true:

- [ ] A single standalone `index.html` contains the entire application.
- [ ] All CSS is in one `<style>` section.
- [ ] All JavaScript is in one `<script>` section.
- [ ] No external dependencies are required.
- [ ] The application fills the entire browser viewport.
- [ ] Only the game is visible during gameplay.
- [ ] A random number from `0` through `15` appears at the top.
- [ ] The number continuously falls toward the bottom.
- [ ] The player can type only `0` and `1`.
- [ ] The typed digits are displayed prominently in the background.
- [ ] Exactly four binary digits are required.
- [ ] `Enter` validates the four-digit answer.
- [ ] A correct answer makes the number disappear.
- [ ] A correct answer immediately starts a new round.
- [ ] A wrong answer is displayed in red.
- [ ] The wrong input disappears after a short delay.
- [ ] The player can retry the same number.
- [ ] The falling number continues moving after a wrong answer.
- [ ] Reaching the bottom causes Game Over.
- [ ] Game Over stops the game.
- [ ] Pressing `Enter` after Game Over restarts the game.
- [ ] The page does not scroll.
- [ ] Multiple animation loops cannot be accidentally created.
- [ ] The game works by opening the HTML file directly in a modern browser.