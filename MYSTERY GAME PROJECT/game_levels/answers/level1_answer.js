/**
 * Answer for Level 1: The Beginning
 *
 * This file contains the correct answer for Level 1 of the MYSTERIO game.
 * The answer is loaded by level1.html when the page is loaded.
 *
 * To change the answer, simply modify the correctAnswer value below.
 */

// The correct answer for Level 1
const level1Answer = {
    // The correct answer for the paragraph puzzle
    correctAnswer: "answer",

    // The correct theory for the case
    correctTheory: {
        who: "amazing-aureolin",
        weapon: "heavy-candle",
        where: "enormous-bathroom"
    },

    // Hint text that appears in the puzzle
    hintText: "Hint: The answer is hidden in the paragraph",

    // Feedback messages
    messages: {
        correct: "Correct! You've solved the puzzle. The path is now open.",
        incorrect: "Incorrect. Look more carefully at the paragraph and try again.",
        theoryCorrect: "Your theory is correct! You've solved the case!",
        theoryIncorrect: "Your theory is not quite right. Try again with different selections."
    }
};

// Don't modify this line - it's needed to make the answer available to the level
if (typeof module !== 'undefined') module.exports = level1Answer;
