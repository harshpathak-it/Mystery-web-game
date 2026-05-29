/**
 * Answer Template for MYSTERIO Game Levels
 * 
 * This file serves as a template for creating answer files for new levels.
 * Copy this file and rename it to levelX_answer.js (where X is the level number).
 * 
 * To use this template:
 * 1. Copy this file and rename it to match your level (e.g., level4_answer.js)
 * 2. Modify the levelAnswer object to contain the correct answers for your level
 * 3. Update the comments to reflect the specific level
 */

// The correct answer for the level
const levelAnswer = {
    // Define your answer properties here
    // Examples:
    
    // For a sequence puzzle
    sequence: ["item1", "item2", "item3"],
    
    // For a pattern matching puzzle
    pattern: "specific_pattern",
    
    // For a code/combination puzzle
    combination: "1234",
    
    // For a multi-step puzzle
    steps: [
        { action: "step1", value: "value1" },
        { action: "step2", value: "value2" },
        { action: "step3", value: "value3" }
    ],
    
    // Hint text that appears in the puzzle
    hintText: "Your hint text here",
    
    // Feedback messages
    messages: {
        correct: "Success message here",
        incorrect: "Failure message here"
    }
};

// Don't modify this line - it's needed to make the answer available to the level
if (typeof module !== 'undefined') module.exports = levelAnswer;
