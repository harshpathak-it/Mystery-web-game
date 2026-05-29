/**
 * Answer for Level 3: Hidden Secrets
 * 
 * This file contains the correct answer for Level 3 of the MYSTERIO game.
 * The answer is loaded by level3.html when the page is loaded.
 * 
 * To change the answer, simply modify the correctAnswer object below.
 */

// The correct answer for Level 3
const level3Answer = {
    // Example: The correct sequence of dial turns
    dialSequence: [
        { direction: "right", turns: 3 },
        { direction: "left", turns: 2 },
        { direction: "right", turns: 1 }
    ],
    
    // Example: The correct gear positions
    gearPositions: [2, 5, 3, 1, 4],
    
    // Example: The correct combination
    combination: "312",
    
    // Hint text that appears in the puzzle
    hintText: "Three turns right, two turns left, one turn to the heart of it all.",
    
    // Feedback messages
    messages: {
        correct: "The mechanism clicks into place!",
        incorrect: "The gears grind but don't align. Try again."
    }
};

// Don't modify this line - it's needed to make the answer available to the level
if (typeof module !== 'undefined') module.exports = level3Answer;
