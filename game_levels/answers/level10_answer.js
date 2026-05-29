/**
 * Answer for Level 10: Final Mystery
 * 
 * This file contains the correct answer for the final level of the MYSTERIO game.
 * The answer is loaded by level10.html when the page is loaded.
 * 
 * To change the answer, simply modify the correctAnswer object below.
 */

// The correct answer for Level 10
const level10Answer = {
    // Example: The correct sequence of cosmic symbols
    cosmicSequence: ["☽", "★", "☀", "♆", "♇"],
    
    // Example: The correct pattern of energy flows
    energyPattern: [
        [1, 0, 1],
        [0, 1, 0],
        [1, 0, 1]
    ],
    
    // Example: The final code
    finalCode: "MYSTERIO",
    
    // Example: The correct alignment of cosmic elements
    cosmicAlignment: {
        top: "fire",
        right: "water",
        bottom: "earth",
        left: "air",
        center: "spirit"
    },
    
    // Hint text that appears in the puzzle
    hintText: "When all paths converge and all secrets align, the truth will reveal itself.",
    
    // Feedback messages
    messages: {
        correct: "The cosmos aligns! The final mystery is revealed!",
        incorrect: "The cosmic energies remain unbalanced. Try again."
    },
    
    // Special completion message
    completionMessage: `
        <h2 style="color: rgba(138, 43, 226, 0.9); text-shadow: 0 0 10px rgba(138, 43, 226, 0.8);">
            Congratulations!
        </h2>
        <p style="margin-top: 15px; font-size: 1.2rem;">
            You have completed the final mystery!
        </p>
        <p style="margin-top: 10px;">
            All levels have been unlocked.
        </p>
    `
};

// Don't modify this line - it's needed to make the answer available to the level
if (typeof module !== 'undefined') module.exports = level10Answer;
