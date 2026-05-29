// Game progress tracking system
const gameProgress = {
    // Initialize game progress
    init: function() {
        // If no progress exists, create initial progress (only level 1 unlocked)
        if (!localStorage.getItem('mysterioGameProgress')) {
            const initialProgress = {
                lastCompletedLevel: 0,
                unlockedLevels: [1],
                levelData: {}
            };
            this.saveProgress(initialProgress);
        }
        return this.getProgress();
    },

    // Get current progress
    getProgress: function() {
        const progress = localStorage.getItem('mysterioGameProgress');
        const parsedProgress = progress ? JSON.parse(progress) : this.init();
        console.log('Retrieved progress from localStorage:', parsedProgress);
        return parsedProgress;
    },

    // Save progress
    saveProgress: function(progressData) {
        localStorage.setItem('mysterioGameProgress', JSON.stringify(progressData));
    },

    // Check if a level is unlocked
    isLevelUnlocked: function(levelNumber) {
        const progress = this.getProgress();
        return progress.unlockedLevels.includes(Number(levelNumber));
    },

    // Get the highest unlocked level
    getHighestUnlockedLevel: function() {
        const progress = this.getProgress();
        return Math.max(...progress.unlockedLevels);
    },

    // Reset all progress (for testing)
    resetProgress: function() {
        const initialProgress = {
            lastCompletedLevel: 0,
            unlockedLevels: [1],
            levelData: {}
        };
        this.saveProgress(initialProgress);
        return initialProgress;
    }
};

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize game progress (don't reset it)
    gameProgress.init();

    // Log current progress for debugging
    console.log('Current game progress:', gameProgress.getProgress());

    // Create mysterious floating particles
    const particlesContainer = document.getElementById('particles-container');
    const mysteriousSymbols = ['✧', '✦', '★', '✩', '✫', '✬', '✭', '✮', '✯', '✰', '♠', '♣', '☽', '☾', '♆', '♇', '⚜', '⚝'];
    const particleCount = 30;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, mysteriousSymbols);
    }

    // Update level cards based on game progress
    updateLevelCards();

    // Log after updating cards
    console.log('Level cards updated based on progress');

    // Add click event to level cards
    const levelCards = document.querySelectorAll('.level-card');
    levelCards.forEach(card => {
        card.addEventListener('click', function() {
            const levelNumber = this.getAttribute('data-level');

            // Check if level is unlocked in game progress
            if (!gameProgress.isLevelUnlocked(levelNumber)) {
                // Level is locked
                console.log(`Level ${levelNumber} is locked. Complete previous levels to unlock.`);

                // Add shake animation to indicate it's locked
                this.classList.add('shake');
                setTimeout(() => {
                    this.classList.remove('shake');
                }, 500);
            } else {
                // Level is unlocked - navigate to the level page
                console.log(`Starting Level ${levelNumber}`);

                // Navigate to the level page
                window.location.href = `game_levels/level${levelNumber}.html`;
            }
        });
    });

    // Add click event to back button
    const backButton = document.getElementById('back-btn');
    if (backButton) {
        backButton.addEventListener('click', function() {
            // Navigate back to the main page
            window.location.href = 'index.html';
        });
    }
});

// Function to create a floating particle
function createParticle(container, symbols) {
    const particle = document.createElement('div');
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];

    particle.className = 'particle';
    particle.textContent = symbol;
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.fontSize = `${Math.random() * 2 + 1}rem`;
    particle.style.animationDuration = `${Math.random() * 20 + 10}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;

    container.appendChild(particle);

    // Remove particle after animation completes
    setTimeout(() => {
        particle.remove();
        createParticle(container, symbols); // Create a new one to replace it
    }, (parseFloat(particle.style.animationDuration) + parseFloat(particle.style.animationDelay)) * 1000);
}

// Function to update level cards based on game progress
function updateLevelCards() {
    const progress = gameProgress.getProgress();
    console.log('Updating level cards with progress:', progress);
    console.log('Unlocked levels:', progress.unlockedLevels);
    console.log('Last completed level:', progress.lastCompletedLevel);

    const levelCards = document.querySelectorAll('.level-card');

    levelCards.forEach(card => {
        const levelNumber = Number(card.getAttribute('data-level'));
        const lockElement = card.querySelector('.level-lock');

        // Check if this level is unlocked in game progress
        if (progress.unlockedLevels.includes(levelNumber)) {
            // Level is unlocked - remove lock if it exists
            if (lockElement) {
                lockElement.remove();
            }

            // Remove any existing completion indicator
            const existingIndicator = card.querySelector('.completed-indicator');
            if (existingIndicator) {
                existingIndicator.remove();
            }

            // Add a completed indicator if the level has been completed
            if (levelNumber <= progress.lastCompletedLevel) {
                const completedIndicator = document.createElement('div');
                completedIndicator.className = 'completed-indicator';
                completedIndicator.innerHTML = '✓';
                completedIndicator.style.position = 'absolute';
                completedIndicator.style.top = '10px';
                completedIndicator.style.right = '10px';
                completedIndicator.style.color = 'rgba(0, 255, 0, 0.7)';
                completedIndicator.style.fontSize = '1.5rem';
                completedIndicator.style.textShadow = '0 0 5px rgba(0, 255, 0, 0.5)';
                card.appendChild(completedIndicator);
            }
        } else {
            // Level is locked - make sure it has a lock
            if (!lockElement) {
                const lock = document.createElement('div');
                lock.className = 'level-lock';
                const lockIcon = document.createElement('i');
                lockIcon.className = 'lock-icon';
                lockIcon.textContent = '🔒';
                lock.appendChild(lockIcon);
                card.appendChild(lock);
            }
        }
    });
}

// Add styles
const style = document.createElement('style');
style.textContent = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.shake {
    animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
}

/* Reset button for testing */
#reset-progress {
    position: fixed;
    bottom: 10px;
    left: 10px;
    padding: 5px 10px;
    background-color: rgba(255, 0, 0, 0.3);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 3px;
    font-size: 0.8rem;
    cursor: pointer;
    z-index: 100;
}

#reset-progress:hover {
    background-color: rgba(255, 0, 0, 0.5);
}
`;
document.head.appendChild(style);

// Add a reset button for testing (hidden in production)
function addResetButton() {
    const resetBtn = document.createElement('button');
    resetBtn.id = 'reset-progress';
    resetBtn.textContent = 'Reset Progress';
    resetBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to reset all game progress? This will lock all levels except Level 1.')) {
            gameProgress.resetProgress();
            updateLevelCards();
            alert('Game progress has been reset. Only Level 1 is now unlocked.');
        }
    });
    document.body.appendChild(resetBtn);
}

// Add reset button to reset progress
addResetButton();
