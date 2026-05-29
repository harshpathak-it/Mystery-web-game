// Level 1 specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('Level 1 loaded');

    // Current level number
    const currentLevel = 1;

    // Puzzle message element
    const puzzleMessage = document.getElementById('puzzle-message');

    // Create hint popup element
    const hintPopup = document.createElement('div');
    hintPopup.className = 'hint-popup';
    hintPopup.innerHTML = `
        <h3>💡 Hint</h3>
        <p>While Deductive Logico was investigating the case, the phone in the
mansion rang. When he answered it, a confident voice said, "I just cast
some runes, Logico, and they said that Dame Obsidian ate with a fork."
Before Logico could ask who they were, they hung up. </p>
        <button class="close-btn">Close</button>
    `;
    document.body.appendChild(hintPopup);

    // Add click event to hint button
    document.getElementById('hint-btn').addEventListener('click', function() {
        // Show the hint popup with fade-in effect
        hintPopup.style.display = 'block';
        setTimeout(() => {
            hintPopup.style.opacity = '1';
        }, 10);

        // Play a sound effect when showing the hint
        const hintSound = new Audio('https://www.soundjay.com/buttons/sounds/button-35.mp3');
        hintSound.volume = 0.5;
        hintSound.play();
    });

    // Add click event to close button
    hintPopup.querySelector('.close-btn').addEventListener('click', function() {
        // Hide the hint popup with fade-out effect
        hintPopup.style.opacity = '0';

        // After fade-out animation completes, completely hide the popup
        setTimeout(() => {
            hintPopup.style.display = 'none';
        }, 500);
    });

    // Create mystery notes popup element
    const notesPopup = document.createElement('div');
    notesPopup.className = 'notes-popup';
    notesPopup.innerHTML = `
        <h3>Detective's Case File</h3>
        <p>Select your theory about the crime:</p>

        <div class="notes-options">
            <div class="notes-option" data-option="who">Who?</div>
            <div class="notes-option" data-option="weapon">Weapon?</div>
            <div class="notes-option" data-option="where">Where?</div>
        </div>

        <div class="sub-options" id="who-options">
            <div class="sub-option" data-suboption="dame-obsidian">Dame Obsidian</div>
            <div class="sub-option" data-suboption="midnight-iii">Midnight III</div>
            <div class="sub-option" data-suboption="amazing-aureolin">Amazing Aureolin</div>
        </div>

        <div class="sub-options" id="weapon-options">
            <div class="sub-option" data-suboption="silver-fork">Silver Fork</div>
            <div class="sub-option" data-suboption="aluminum-pipe">Aluminum Pipe</div>
            <div class="sub-option" data-suboption="heavy-candle">Heavy Candle</div>
        </div>

        <div class="sub-options" id="where-options">
            <div class="sub-option" data-suboption="enormous-bathroom">Bathroom</div>
            <div class="sub-option" data-suboption="bedroom">Bedroom</div>
            <div class="sub-option" data-suboption="theater">Theater Room</div>
        </div>

        <p id="theory-summary" style="margin-top: 20px; font-style: italic;">Make your selections to form your theory...</p>

        <div style="margin-top: 20px; display: flex; justify-content: space-between;">
            <button class="submit-theory-btn" style="padding: 8px 15px; background-color: rgba(0, 128, 0, 0.7); border: none; color: white; border-radius: 5px; cursor: pointer; font-family: 'Cinzel Decorative', serif; transition: all 0.3s ease;">Submit Theory</button>
            <button class="close-btn">Close Notes</button>
        </div>

        <p id="theory-result" style="margin-top: 15px; font-weight: bold; display: none;"></p>

        <div class="result-cards-container" style="display: none;">
            <div class="result-card" id="who-result">
                <div class="result-card-inner">
                    <div class="result-card-front">Who?</div>
                    <div class="result-card-back">
                        <span class="icon"></span>
                    </div>
                </div>
            </div>
            <div class="result-card" id="weapon-result">
                <div class="result-card-inner">
                    <div class="result-card-front">Weapon?</div>
                    <div class="result-card-back">
                        <span class="icon"></span>
                    </div>
                </div>
            </div>
            <div class="result-card" id="where-result">
                <div class="result-card-inner">
                    <div class="result-card-front">Where?</div>
                    <div class="result-card-back">
                        <span class="icon"></span>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(notesPopup);

    // Add click event to notes button
    document.getElementById('notes-btn').addEventListener('click', function() {
        // Show the notes popup with fade-in effect
        notesPopup.style.display = 'block';
        setTimeout(() => {
            notesPopup.style.opacity = '1';
        }, 10);
    });

    // Add click events to options
    const options = notesPopup.querySelectorAll('.notes-option');
    const subOptions = notesPopup.querySelectorAll('.sub-options');
    const theoryText = notesPopup.querySelector('#theory-summary');

    // Object to store selected options
    const selectedTheory = {
        who: null,
        weapon: null,
        where: null
    };

    // Function to update theory summary
    function updateTheorySummary() {
        let summary = 'Your theory: ';

        if (selectedTheory.who) {
            // Find the element with this data-suboption and get its text content
            const whoElement = document.querySelector(`.sub-option[data-suboption="${selectedTheory.who}"]`);
            summary += whoElement ? whoElement.textContent : selectedTheory.who;
        } else {
            summary += '[select suspect]';
        }

        summary += ' used the ';

        if (selectedTheory.weapon) {
            // Find the element with this data-suboption and get its text content
            const weaponElement = document.querySelector(`.sub-option[data-suboption="${selectedTheory.weapon}"]`);
            summary += weaponElement ? weaponElement.textContent : selectedTheory.weapon;
        } else {
            summary += '[select weapon]';
        }

        summary += ' in the ';

        if (selectedTheory.where) {
            // Find the element with this data-suboption and get its text content
            const whereElement = document.querySelector(`.sub-option[data-suboption="${selectedTheory.where}"]`);
            summary += whereElement ? whereElement.textContent : selectedTheory.where;
        } else {
            summary += '[select location]';
        }

        theoryText.textContent = summary;
    }

    // Initialize theory summary
    updateTheorySummary();

    // Add click events to main options
    options.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            options.forEach(opt => opt.classList.remove('active'));

            // Add active class to clicked option
            this.classList.add('active');

            // Hide all sub-options
            subOptions.forEach(sub => sub.classList.remove('active'));

            // Show corresponding sub-options
            const optionType = this.getAttribute('data-option');
            document.getElementById(`${optionType}-options`).classList.add('active');
        });
    });

    // Add click events to sub-options
    const allSubOptions = notesPopup.querySelectorAll('.sub-option');
    allSubOptions.forEach(subOption => {
        subOption.addEventListener('click', function() {
            // Get parent option type
            const parentId = this.parentElement.id;
            const optionType = parentId.replace('-options', '');

            // Remove selected class from siblings
            this.parentElement.querySelectorAll('.sub-option').forEach(sib => {
                sib.classList.remove('selected');
            });

            // Add selected class to this sub-option
            this.classList.add('selected');

            // Update selected theory
            selectedTheory[optionType] = this.getAttribute('data-suboption');

            // Update theory summary
            updateTheorySummary();
        });
    });

    // Add click event to submit theory button
    notesPopup.querySelector('.submit-theory-btn').addEventListener('click', function() {
        const theoryResult = notesPopup.querySelector('#theory-result');

        // Check if all selections have been made
        if (!selectedTheory.who || !selectedTheory.weapon || !selectedTheory.where) {
            theoryResult.textContent = "Please make selections for all three categories.";
            theoryResult.style.color = "yellow";
            theoryResult.style.display = "block";
            return;
        }

        // Check individual parts of the theory
        const whoCorrect = selectedTheory.who === level1Answer.correctTheory.who;
        const weaponCorrect = selectedTheory.weapon === level1Answer.correctTheory.weapon;
        const whereCorrect = selectedTheory.where === level1Answer.correctTheory.where;

        // Check if the entire theory matches the correct answer
        const isCorrect = whoCorrect && weaponCorrect && whereCorrect;

        // Display result
        if (isCorrect) {
            theoryResult.textContent = level1Answer.messages.theoryCorrect;
            theoryResult.style.color = "lime";

            // Unlock next level
            completeLevel();
        } else {
            theoryResult.textContent = level1Answer.messages.theoryIncorrect;
            theoryResult.style.color = "red";
        }

        theoryResult.style.display = "block";

        // Show result cards container
        const resultCardsContainer = notesPopup.querySelector('.result-cards-container');
        resultCardsContainer.style.display = 'flex';

        // Setup result cards
        const whoCard = notesPopup.querySelector('#who-result .result-card-inner');
        const weaponCard = notesPopup.querySelector('#weapon-result .result-card-inner');
        const whereCard = notesPopup.querySelector('#where-result .result-card-inner');

        // Setup back of cards
        const whoBack = notesPopup.querySelector('#who-result .result-card-back');
        const weaponBack = notesPopup.querySelector('#weapon-result .result-card-back');
        const whereBack = notesPopup.querySelector('#where-result .result-card-back');

        // Setup icons
        const whoIcon = whoBack.querySelector('.icon');
        const weaponIcon = weaponBack.querySelector('.icon');
        const whereIcon = whereBack.querySelector('.icon');

        // Set correct/incorrect classes and icons
        if (whoCorrect) {
            whoBack.className = 'result-card-back correct';
            whoIcon.textContent = '✓';
        } else {
            whoBack.className = 'result-card-back incorrect';
            whoIcon.textContent = '❌';
        }

        if (weaponCorrect) {
            weaponBack.className = 'result-card-back correct';
            weaponIcon.textContent = '✓';
        } else {
            weaponBack.className = 'result-card-back incorrect';
            weaponIcon.textContent = '❌';
        }

        if (whereCorrect) {
            whereBack.className = 'result-card-back correct';
            whereIcon.textContent = '✓';
        } else {
            whereBack.className = 'result-card-back incorrect';
            whereIcon.textContent = '❌';
        }

        // Flip cards with delay
        setTimeout(() => {
            whoCard.style.transform = 'rotateY(180deg)';

            setTimeout(() => {
                weaponCard.style.transform = 'rotateY(180deg)';

                setTimeout(() => {
                    whereCard.style.transform = 'rotateY(180deg)';
                }, 500);
            }, 500);
        }, 500);
    });

    // Add click event to close button for notes popup
    notesPopup.querySelector('.close-btn').addEventListener('click', function() {
        // Hide the notes popup with fade-out effect
        notesPopup.style.opacity = '0';

        // After fade-out animation completes, completely hide the popup
        setTimeout(() => {
            notesPopup.style.display = 'none';

            // Remove the popup from DOM to ensure all event listeners are removed
            document.body.removeChild(notesPopup);

            // Create a new popup with the same content
            const newNotesPopup = document.createElement('div');
            newNotesPopup.className = 'notes-popup';
            newNotesPopup.innerHTML = `
                <h3>Detective's Case File</h3>
                <p>Select your theory about the crime:</p>

                <div class="notes-options">
                    <div class="notes-option" data-option="who">Who?</div>
                    <div class="notes-option" data-option="weapon">Weapon?</div>
                    <div class="notes-option" data-option="where">Where?</div>
                </div>

                <div class="sub-options" id="who-options">
                    <div class="sub-option" data-suboption="dame-obsidian">Dame Obsidian</div>
                    <div class="sub-option" data-suboption="midnight-iii">Midnight III</div>
                    <div class="sub-option" data-suboption="amazing-aureolin">Amazing Aureolin</div>
                </div>

                <div class="sub-options" id="weapon-options">
                    <div class="sub-option" data-suboption="silver-fork">Silver Fork</div>
                    <div class="sub-option" data-suboption="aluminum-pipe">Aluminum Pipe</div>
                    <div class="sub-option" data-suboption="heavy-candle">Heavy Candle</div>
                </div>

                <div class="sub-options" id="where-options">
                    <div class="sub-option" data-suboption="enormous-bathroom">Bathroom</div>
                    <div class="sub-option" data-suboption="bedroom">Bedroom</div>
                    <div class="sub-option" data-suboption="theater">Theater Room</div>
                </div>

                <p id="theory-summary" style="margin-top: 20px; font-style: italic;">Make your selections to form your theory...</p>

                <div style="margin-top: 20px; display: flex; justify-content: space-between;">
                    <button class="submit-theory-btn" style="padding: 8px 15px; background-color: rgba(0, 128, 0, 0.7); border: none; color: white; border-radius: 5px; cursor: pointer; font-family: 'Cinzel Decorative', serif; transition: all 0.3s ease;">Submit Theory</button>
                    <button class="close-btn">Close Notes</button>
                </div>

                <p id="theory-result" style="margin-top: 15px; font-weight: bold; display: none;"></p>

                <div class="result-cards-container" style="display: none;">
                    <div class="result-card" id="who-result">
                        <div class="result-card-inner">
                            <div class="result-card-front">Who?</div>
                            <div class="result-card-back">
                                <span class="icon"></span>
                            </div>
                        </div>
                    </div>
                    <div class="result-card" id="weapon-result">
                        <div class="result-card-inner">
                            <div class="result-card-front">Weapon?</div>
                            <div class="result-card-back">
                                <span class="icon"></span>
                            </div>
                        </div>
                    </div>
                    <div class="result-card" id="where-result">
                        <div class="result-card-inner">
                            <div class="result-card-front">Where?</div>
                            <div class="result-card-back">
                                <span class="icon"></span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(newNotesPopup);

            // Add click event to the new notes button
            document.getElementById('notes-btn').addEventListener('click', function() {
                newNotesPopup.style.display = 'block';
                setTimeout(() => {
                    newNotesPopup.style.opacity = '1';
                }, 10);
            });

            // Add click events to options in the new popup
            const newOptions = newNotesPopup.querySelectorAll('.notes-option');
            const newSubOptions = newNotesPopup.querySelectorAll('.sub-options');
            const newTheoryText = newNotesPopup.querySelector('#theory-summary');

            // Object to store selected options for the new popup
            const newSelectedTheory = {
                who: null,
                weapon: null,
                where: null
            };

            // Function to update theory summary for the new popup
            function updateNewTheorySummary() {
                let summary = 'Your theory: ';

                if (newSelectedTheory.who) {
                    // Find the element with this data-suboption and get its text content
                    const whoElement = newNotesPopup.querySelector(`.sub-option[data-suboption="${newSelectedTheory.who}"]`);
                    summary += whoElement ? whoElement.textContent : newSelectedTheory.who;
                } else {
                    summary += '[select suspect]';
                }

                summary += ' used the ';

                if (newSelectedTheory.weapon) {
                    // Find the element with this data-suboption and get its text content
                    const weaponElement = newNotesPopup.querySelector(`.sub-option[data-suboption="${newSelectedTheory.weapon}"]`);
                    summary += weaponElement ? weaponElement.textContent : newSelectedTheory.weapon;
                } else {
                    summary += '[select weapon]';
                }

                summary += ' in the ';

                if (newSelectedTheory.where) {
                    // Find the element with this data-suboption and get its text content
                    const whereElement = newNotesPopup.querySelector(`.sub-option[data-suboption="${newSelectedTheory.where}"]`);
                    summary += whereElement ? whereElement.textContent : newSelectedTheory.where;
                } else {
                    summary += '[select location]';
                }

                newTheoryText.textContent = summary;
            }

            // Initialize theory summary for the new popup
            updateNewTheorySummary();

            // Add click events to main options in the new popup
            newOptions.forEach(option => {
                option.addEventListener('click', function() {
                    // Remove active class from all options
                    newOptions.forEach(opt => opt.classList.remove('active'));

                    // Add active class to clicked option
                    this.classList.add('active');

                    // Hide all sub-options
                    newSubOptions.forEach(sub => sub.classList.remove('active'));

                    // Show corresponding sub-options
                    const optionType = this.getAttribute('data-option');
                    newNotesPopup.querySelector(`#${optionType}-options`).classList.add('active');
                });
            });

            // Add click events to sub-options in the new popup
            const newAllSubOptions = newNotesPopup.querySelectorAll('.sub-option');
            newAllSubOptions.forEach(subOption => {
                subOption.addEventListener('click', function() {
                    // Get parent option type
                    const parentId = this.parentElement.id;
                    const optionType = parentId.replace('-options', '');

                    // Remove selected class from siblings
                    this.parentElement.querySelectorAll('.sub-option').forEach(sib => {
                        sib.classList.remove('selected');
                    });

                    // Add selected class to this sub-option
                    this.classList.add('selected');

                    // Update selected theory
                    newSelectedTheory[optionType] = this.getAttribute('data-suboption');

                    // Update theory summary
                    updateNewTheorySummary();
                });
            });

            // Add click event to submit theory button in the new popup
            newNotesPopup.querySelector('.submit-theory-btn').addEventListener('click', function() {
                const theoryResult = newNotesPopup.querySelector('#theory-result');

                // Check if all selections have been made
                if (!newSelectedTheory.who || !newSelectedTheory.weapon || !newSelectedTheory.where) {
                    theoryResult.textContent = "Please make selections for all three categories.";
                    theoryResult.style.color = "yellow";
                    theoryResult.style.display = "block";
                    return;
                }

                // Check individual parts of the theory
                const whoCorrect = newSelectedTheory.who === level1Answer.correctTheory.who;
                const weaponCorrect = newSelectedTheory.weapon === level1Answer.correctTheory.weapon;
                const whereCorrect = newSelectedTheory.where === level1Answer.correctTheory.where;

                // Check if the entire theory matches the correct answer
                const isCorrect = whoCorrect && weaponCorrect && whereCorrect;

                // Display result
                if (isCorrect) {
                    theoryResult.textContent = level1Answer.messages.theoryCorrect;
                    theoryResult.style.color = "lime";

                    // Unlock next level
                    completeLevel();
                } else {
                    theoryResult.textContent = level1Answer.messages.theoryIncorrect;
                    theoryResult.style.color = "red";
                }

                theoryResult.style.display = "block";

                // Show result cards container
                const resultCardsContainer = newNotesPopup.querySelector('.result-cards-container');
                resultCardsContainer.style.display = 'flex';

                // Setup result cards
                const whoCard = newNotesPopup.querySelector('#who-result .result-card-inner');
                const weaponCard = newNotesPopup.querySelector('#weapon-result .result-card-inner');
                const whereCard = newNotesPopup.querySelector('#where-result .result-card-inner');

                // Setup back of cards
                const whoBack = newNotesPopup.querySelector('#who-result .result-card-back');
                const weaponBack = newNotesPopup.querySelector('#weapon-result .result-card-back');
                const whereBack = newNotesPopup.querySelector('#where-result .result-card-back');

                // Setup icons
                const whoIcon = whoBack.querySelector('.icon');
                const weaponIcon = weaponBack.querySelector('.icon');
                const whereIcon = whereBack.querySelector('.icon');

                // Set correct/incorrect classes and icons
                if (whoCorrect) {
                    whoBack.className = 'result-card-back correct';
                    whoIcon.textContent = '✓';
                } else {
                    whoBack.className = 'result-card-back incorrect';
                    whoIcon.textContent = '❌';
                }

                if (weaponCorrect) {
                    weaponBack.className = 'result-card-back correct';
                    weaponIcon.textContent = '✓';
                } else {
                    weaponBack.className = 'result-card-back incorrect';
                    weaponIcon.textContent = '❌';
                }

                if (whereCorrect) {
                    whereBack.className = 'result-card-back correct';
                    whereIcon.textContent = '✓';
                } else {
                    whereBack.className = 'result-card-back incorrect';
                    whereIcon.textContent = '❌';
                }

                // Flip cards with delay
                setTimeout(() => {
                    whoCard.style.transform = 'rotateY(180deg)';

                    setTimeout(() => {
                        weaponCard.style.transform = 'rotateY(180deg)';

                        setTimeout(() => {
                            whereCard.style.transform = 'rotateY(180deg)';
                        }, 500);
                    }, 500);
                }, 500);
            });

            // Add click event to close button for the new popup
            newNotesPopup.querySelector('.close-btn').addEventListener('click', function() {
                newNotesPopup.style.opacity = '0';
                setTimeout(() => {
                    newNotesPopup.style.display = 'none';
                }, 500);
            });
        }, 500);
    });

    // Auto-complete functionality
    // When the user clicks anywhere in the puzzle area, complete the level
    const gameObject = document.querySelector('.game-object');

    // Add click event for level completion
    gameObject.addEventListener('click', function() {
        completeLevel();
    });

    // Function to complete the level
    function completeLevel() {
        // Mark the level as completed and unlock the next level
        const nextLevel = unlockNextLevel(currentLevel);

        // Show completion message
        showMessage(`
            <h3>Level ${currentLevel} Completed!</h3>
            <p>You have unlocked Level ${nextLevel}</p>
        `, 3000);

        // Log progress for debugging
        console.log('Updated game progress:', gameProgress.getProgress());

        // Enable the next level button
        const nextLevelBtn = document.getElementById('next-level-btn');
        if (nextLevelBtn) {
            nextLevelBtn.style.opacity = '1';
            nextLevelBtn.style.pointerEvents = 'auto';
        }
    }

    // Initialize flip cards
    const flipCards = document.querySelectorAll('.flip-card');

    // Add click events to each flip card
    flipCards.forEach(card => {
        card.addEventListener('click', function() {
            const inner = this.querySelector('.flip-card-inner');

            // Toggle the flip
            if (inner.style.transform === 'rotateY(180deg)') {
                inner.style.transform = 'rotateY(0deg)';
            } else {
                inner.style.transform = 'rotateY(180deg)';
            }
        });
    });

    // Category switching functionality
    const categoryButtons = document.querySelectorAll('.category-btn');

    // SUSPECTS: Replace these paths with your suspect photos
    // 1. Add your photos to the images folder
    // 2. Name them as shown below or update the paths to match your file names
    const suspectImages = [
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.54 PM (1).jpeg", // Replace with your first suspect front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-12 at 9.16.54 PM.jpeg"    // Replace with your first suspect back image
        },
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.54 PM.jpeg", // Replace with your second suspect front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.58 PM.jpeg"    // Replace with your second suspect back image
        },
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.53 PM.jpeg", // Replace with your third suspect front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.58 PM (1).jpeg"    // Replace with your third suspect back image
        }
    ];

    // WEAPONS: Replace these paths with your weapon photos
    // 1. Add your photos to the images folder
    // 2. Name them as shown below or update the paths to match your file names
    const weaponImages = [
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.50 PM.jpeg", // Replace with your first weapon front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.56 PM (2).jpeg"    // Replace with your first weapon back image
        },
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.51 PM.jpeg", // Replace with your second weapon front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.55 PM.jpeg"    // Replace with your second weapon back image
        },
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.52 PM.jpeg", // Replace with your third weapon front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.55 PM (1).jpeg"    // Replace with your third weapon back image
        }
    ];

    // LOCATIONS: Replace these paths with your location photos
    // 1. Add your photos to the images folder
    // 2. Name them as shown below or update the paths to match your file names
    const locationImages = [
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.53 PM (1).jpeg", // Replace with your first location front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.57 PM.jpeg"    // Replace with your first location back image
        },
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.52 PM (1).jpeg", // Replace with your second location front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.56 PM.jpeg"    // Replace with your second location back image
        },
        {
            front: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.51 PM (1).jpeg", // Replace with your third location front image
            back: "c:\\Users\\harsh\\Downloads\\WhatsApp Image 2025-05-13 at 8.07.56 PM (1).jpeg"    // Replace with your third location back image
        }
    ];

    // Function to update card images based on category
    function updateCardImages(category) {
        let images;

        // Determine which set of images to use
        if (category === 'suspects') {
            images = suspectImages;
        } else if (category === 'weapons') {
            images = weaponImages;
        } else if (category === 'locations') {
            images = locationImages;
        }

        // Update each card with the appropriate images
        flipCards.forEach((card, index) => {
            if (index < images.length) {
                const frontImg = card.querySelector('.flip-card-front img');
                const backImg = card.querySelector('.flip-card-back img');

                // Reset card to front face when changing categories
                const inner = card.querySelector('.flip-card-inner');
                inner.style.transform = 'rotateY(0deg)';

                // Update images
                frontImg.src = images[index].front;
                backImg.src = images[index].back;
            }
        });
    }

    // Add click events to category buttons
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';
            });

            // Add active class to clicked button
            this.classList.add('active');
            this.style.backgroundColor = 'rgba(138, 43, 226, 0.8)';

            // Update card images based on category
            const category = this.id.replace('-btn', '');
            updateCardImages(category);
        });
    });

    // Book button functionality
    const bookBtn = document.getElementById('book-btn');
    const storyContainer = document.getElementById('story-container');
    let storyVisible = false;

    // Add click event to book button
    bookBtn.addEventListener('click', function() {
        // Toggle story visibility
        storyVisible = !storyVisible;

        // Update button style
        if (storyVisible) {
            bookBtn.style.backgroundColor = 'rgba(138, 43, 226, 0.8)';
            storyContainer.style.display = 'block';

            // Add a smooth fade-in effect
            storyContainer.style.opacity = '0';
            setTimeout(() => {
                storyContainer.style.transition = 'opacity 0.5s ease';
                storyContainer.style.opacity = '1';
            }, 10);
        } else {
            bookBtn.style.backgroundColor = 'rgba(0, 0, 0, 0.6)';

            // Add a smooth fade-out effect
            storyContainer.style.transition = 'opacity 0.5s ease';
            storyContainer.style.opacity = '0';
            setTimeout(() => {
                storyContainer.style.display = 'none';
            }, 500);
        }

        // Play a page-turning sound effect
        const pageSound = new Audio('https://www.soundjay.com/page-flip-sounds/page-flip-01a.mp3');
        pageSound.volume = 0.5;
        pageSound.play();
    });

    // Matrix functionality
    document.querySelectorAll('table.matrix td').forEach(cell => {
        let state = 0; // 0: empty, 1: cross, 2: tick, 3: question mark

        cell.addEventListener('click', function () {
            state = (state + 1) % 4;
            switch (state) {
                case 0:
                    this.textContent = '';
                    this.removeAttribute('data-state');
                    break;
                case 1:
                    this.textContent = '❌';
                    this.setAttribute('data-state', 'cross');
                    break;
                case 2:
                    this.textContent = '✓';
                    this.setAttribute('data-state', 'tick');
                    break;
                case 3:
                    this.textContent = '?';
                    this.setAttribute('data-state', 'question');
                    break;
            }
        });
    });
});
