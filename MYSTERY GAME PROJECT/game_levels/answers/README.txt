MYSTERIO GAME - ANSWERS FOLDER
============================

This folder contains the answer files for each level of the MYSTERIO game.
Each file defines the correct answers for its corresponding level's puzzles.

FILES INCLUDED:
--------------
1. level1_answer.js - Answers for Level 1: The Beginning
2. level2_answer.js - Answers for Level 2: Dark Shadows
3. level3_answer.js - Answers for Level 3: Hidden Secrets
4. level10_answer.js - Answers for Level 10: Final Mystery
5. level_answer_template.js - Template for creating answer files for levels 4-9

HOW TO USE THESE FILES:
---------------------
1. Each answer file contains a JavaScript object with the correct answers for a level
2. The level HTML files load these answer files to check if the player's solution is correct
3. To change the answer for a level, simply edit the corresponding answer file
4. No need to modify the level HTML or JavaScript files when changing answers

CREATING ANSWER FILES FOR NEW LEVELS:
-----------------------------------
1. Copy level_answer_template.js
2. Rename it to match your level number (e.g., level4_answer.js)
3. Edit the file to define the correct answers for your level
4. Make sure to update the comments to reflect your specific level

LOADING ANSWER FILES IN LEVEL HTML:
---------------------------------
To load an answer file in your level HTML, add this script tag before your level's JavaScript:

```html
<script src="answers/levelX_answer.js"></script>
```

Replace X with your level number.

Then, in your level's JavaScript, you can access the answers like this:

```javascript
// Get the correct answer from the answer file
const correctAnswer = levelXAnswer.yourAnswerProperty;

// Check if the player's answer is correct
if (playerAnswer === correctAnswer) {
    // Enable the Complete Level button
    const completeBtn = document.getElementById('complete-level-btn');
    completeBtn.disabled = false;
    completeBtn.style.opacity = '1';
    completeBtn.style.cursor = 'pointer';
}
```

EXAMPLE ANSWER FILE STRUCTURE:
----------------------------
```javascript
const levelAnswer = {
    // The correct answer(s)
    correctSymbols: ['star'],
    
    // Hint text
    hintText: "The symbol that eternally spins",
    
    // Feedback messages
    messages: {
        correct: "Correct! The path is now open.",
        incorrect: "Incorrect. Try again."
    }
};
```

SECURITY NOTE:
------------
Since these answer files are loaded in the browser, players could potentially view the answers
by inspecting the page source or network requests. For a more secure implementation, you would
need to check answers on a server. However, for a simple game, this client-side approach is
sufficient and makes editing answers much easier.
