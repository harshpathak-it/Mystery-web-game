MYSTERIO GAME - LEVEL EDITING GUIDE
===============================

This folder contains individual HTML files for each level of your MYSTERIO game.
You can edit these files to customize each level with your own content, puzzles, and challenges.

LEVEL PROGRESSION SYSTEM:
-----------------------
The game includes a level progression system that:
- Only allows players to access levels they have unlocked
- Automatically unlocks the next level when a player completes the current level
- Saves progress using localStorage so players can continue where they left off
- Shows a completion indicator on levels the player has finished
- Prevents direct URL access to locked levels

FILES INCLUDED:
--------------
1. level1.html - The Beginning
2. level2.html - Dark Shadows
3. level3.html - Hidden Secrets
4. level10.html - Final Mystery (example of a final level)
5. level_template.html - Template for creating levels 4-9

SHARED FILES:
------------
- level_styles.css - Common CSS styles for all level pages
- level_script.js - Common JavaScript functions for all level pages and progression system

HOW TO EDIT A LEVEL:
------------------
1. Open the HTML file for the level you want to edit (e.g., level1.html)
2. Look for the <main> section which contains the level content
3. Edit the content inside the "level-content" div
4. You can add text, images, puzzles, or any other HTML content
5. Save the file when you're done

HOW TO CREATE MISSING LEVELS:
---------------------------
1. Make a copy of level_template.html
2. Rename it to match the level number (e.g., level4.html)
3. Open the file and replace all placeholder text:
   - LEVEL_NAME with the name of the level
   - LEVEL_SUBTITLE with a subtitle for the level
   - LEVEL_HEADING with a heading for the level content
   - LEVEL_DESCRIPTION_PARAGRAPH_1, 2, 3 with your level description
   - PUZZLE_NAME with the name of your puzzle
   - PUZZLE_DESCRIPTION with a description of your puzzle
   - PUZZLE_CLUE with a clue for your puzzle
   - puzzleId with a unique ID for your puzzle
   - PREV with the previous level number
   - NEXT with the next level number
4. Save the file when you're done

ADDING PUZZLES:
-------------
1. Find the "puzzle-container" div in the level HTML file
2. Replace the content inside the "game-object" div with your puzzle
3. You can use HTML, CSS, and JavaScript to create interactive puzzles
4. Add any puzzle-specific JavaScript in the <script> section at the bottom of the file

LEVEL COMPLETION:
---------------
Each level has a "Complete Level" button that is initially disabled. The player must solve the level's puzzle to enable this button. Once enabled and clicked, the button:
1. Marks the current level as completed
2. Unlocks the next level
3. Shows a completion message
4. Disables itself to prevent multiple completions

Level 1 includes a working example of a puzzle that must be solved before the Complete Level button is enabled. The player must select the correct symbol (star) and click "Check Answer" to unlock the button.

To implement your own puzzles:
1. Create your puzzle in the puzzle-container div
2. Add JavaScript logic to check if the puzzle is solved
3. When solved, enable the Complete Level button with:
   ```javascript
   const completeBtn = document.getElementById('complete-level-btn');
   completeBtn.disabled = false;
   completeBtn.style.opacity = '1';
   completeBtn.style.cursor = 'pointer';
   ```

NAVIGATION:
---------
- Each level has "Previous Level" and "Next Level" buttons
- Make sure the links in these buttons point to the correct level files
- The first level has a "Back to Levels" button instead of "Previous Level"
- The final level has a "Back to Levels" button instead of "Next Level"

STYLING:
-------
- You can add level-specific styles in a <style> section in the <head> of each level file
- See level10.html for an example of level-specific styling
- For changes that should apply to all levels, edit level_styles.css

JAVASCRIPT:
---------
- Common functions are available in level_script.js
- You can use these functions in your level-specific JavaScript
- Available functions include:
  - initParticles() - Initialize floating particles
  - createParticle() - Create a single particle
  - showMessage(message, duration) - Show a message to the player
  - checkLevelCompletion() - Check if the level is completed
  - unlockNextLevel(currentLevel) - Unlock the next level
  - saveGameProgress(levelNumber, data) - Save game progress
  - loadGameProgress(levelNumber) - Load game progress

TIPS:
----
- Test each level after editing to make sure everything works
- Keep puzzles consistent with the mysterious theme of the game
- Consider the difficulty progression from level to level
- Add visual cues and clear instructions for players
- Use the clue system to provide hints without giving away the solution

TESTING THE PROGRESSION SYSTEM:
----------------------------
To test the level progression system:
1. Complete Level 1 by clicking the "Complete Level" button
2. This will unlock Level 2
3. Return to the levels page to see Level 2 is now unlocked
4. Continue this process to unlock all levels

To reset progress for testing:
1. Open your browser's developer tools (F12)
2. Go to the Application tab
3. Select "Local Storage" on the left
4. Find and delete the "mysterioGameProgress" item
5. Refresh the page - only Level 1 will be unlocked

Alternatively, uncomment the "addResetButton()" line in levels.js to add a reset button to the levels page.

Happy editing!
