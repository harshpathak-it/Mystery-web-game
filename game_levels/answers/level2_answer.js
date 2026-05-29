/**
 * Answer for Level 2: Dark Shadows
 * 
 * This file contains the correct answer for Level 2 of the MYSTERIO game.
 * The answer is loaded by level2.html when the page is loaded.
 * 
 * To change the answer, simply modify the correctAnswer object below.
 */

// The correct answer for Level 2
const level2Answer = {
    // Example: The correct sequence of shadow positions
    shadowSequence: [3, 1, 4, 2],
    
    // Example: The correct shadow pattern
    shadowPattern: "circle",
    
    // Example: The correct shadow color
    shadowColor: "purple",
    
    // Hint text that appears in the puzzle
    hintText: "What casts no shadow yet hides in plain sight?",
    
    // Feedback messages
    messages: {
        correct: "The shadows reveal their secrets!",
        incorrect: "The shadows remain obscured. Try again."
    }
};

// Don't modify this line - it's needed to make the answer available to the level
if (typeof module !== 'undefined') module.exports = level2Answer;
