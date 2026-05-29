// Common JavaScript for all MYSTERIO game level pages

// Create mysterious floating particles
document.addEventListener('DOMContentLoaded', function() {
    // Reset progress on first load to ensure only level 1 is unlocked
    // Uncomment this line to reset progress every time (for testing)
    // gameProgress.resetProgress();

    // Initialize game progress
    gameProgress.init();

    // Check if the current level is unlocked
    checkLevelAccess();

    // Initialize particles
    initParticles();

    // Add navigation button functionality
    setupNavigation();
});

// Function to check if the player has access to this level
function checkLevelAccess() {
    // Get the current level number from the URL
    const currentPath = window.location.pathname;
    const levelMatch = currentPath.match(/level(\d+)\.html/);

    if (levelMatch) {
        const currentLevel = Number(levelMatch[1]);

        // Check if this level is unlocked
        if (!gameProgress.isLevelUnlocked(currentLevel)) {
            // If not unlocked, redirect to the highest unlocked level
            const highestUnlocked = gameProgress.getHighestUnlockedLevel();

            // Show message with more details
            alert(`Level ${currentLevel} is locked! You need to complete previous levels first.\n\nOnly Level ${highestUnlocked} is currently unlocked.\n\nRedirecting to Level ${highestUnlocked}...`);

            // Redirect to the highest unlocked level
            window.location.href = `level${highestUnlocked}.html`;
        }
    }
}

// Function to initialize particles
function initParticles() {
    const particlesContainer = document.getElementById('particles-container');
    const mysteriousSymbols = ['✧', '✦', '★', '✩', '✫', '✬', '✭', '✮', '✯', '✰', '♠', '♣', '☽', '☾', '♆', '♇', '⚜', '⚝'];
    const particleCount = 30;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, mysteriousSymbols);
    }
}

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

// Function to set up navigation buttons
function setupNavigation() {
    // Get all navigation buttons
    const navButtons = document.querySelectorAll('.nav-button');

    // Add click events to all buttons
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add pressed class for animation
            this.classList.add('pressed');

            // Remove pressed class after animation
            setTimeout(() => {
                this.classList.remove('pressed');
            }, 200);
        });
    });
}

// Function to show a message
function showMessage(message, duration = 3000) {
    // Create message element
    const messageContainer = document.createElement('div');
    messageContainer.className = 'game-message';
    messageContainer.style.position = 'fixed';
    messageContainer.style.top = '50%';
    messageContainer.style.left = '50%';
    messageContainer.style.transform = 'translate(-50%, -50%)';
    messageContainer.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    messageContainer.style.color = '#fff';
    messageContainer.style.padding = '20px 40px';
    messageContainer.style.borderRadius = '10px';
    messageContainer.style.fontSize = '1.5rem';
    messageContainer.style.fontFamily = "'Cinzel Decorative', serif";
    messageContainer.style.textAlign = 'center';
    messageContainer.style.zIndex = '100';
    messageContainer.style.opacity = '0';
    messageContainer.style.transition = 'opacity 0.5s ease';
    messageContainer.style.boxShadow = '0 0 20px rgba(138, 43, 226, 0.7)';
    messageContainer.style.textShadow = '0 0 10px rgba(138, 43, 226, 0.7)';

    // Add message text
    messageContainer.innerHTML = message;

    // Add to body
    document.body.appendChild(messageContainer);

    // Fade in
    setTimeout(() => {
        messageContainer.style.opacity = '1';
    }, 100);

    // Fade out and remove
    setTimeout(() => {
        messageContainer.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(messageContainer);
        }, 500);
    }, duration);
}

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
        return progress ? JSON.parse(progress) : this.init();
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

    // Complete a level and unlock the next one
    completeLevel: function(levelNumber) {
        const progress = this.getProgress();
        const nextLevel = Number(levelNumber) + 1;

        // Update last completed level
        progress.lastCompletedLevel = Math.max(progress.lastCompletedLevel, Number(levelNumber));

        // Unlock next level if not already unlocked
        if (!progress.unlockedLevels.includes(nextLevel) && nextLevel <= 10) {
            progress.unlockedLevels.push(nextLevel);
        }

        // Save updated progress
        this.saveProgress(progress);

        return nextLevel;
    },

    // Save level-specific data
    saveLevelData: function(levelNumber, data) {
        const progress = this.getProgress();
        progress.levelData[`level${levelNumber}`] = data;
        this.saveProgress(progress);
    },

    // Get level-specific data
    getLevelData: function(levelNumber) {
        const progress = this.getProgress();
        return progress.levelData[`level${levelNumber}`] || null;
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

// Function to check if a level is completed
function checkLevelCompletion() {
    // This is a placeholder function
    // You can implement your own logic to check if the level is completed
    console.log('Checking level completion...');
    return true;
}

// Function to unlock the next level
function unlockNextLevel(currentLevel) {
    // Use the gameProgress system to complete the level and unlock the next one
    const nextLevel = gameProgress.completeLevel(currentLevel);
    console.log(`Unlocked level ${nextLevel}`);
    return nextLevel;
}

// Function to save game progress
function saveGameProgress(levelNumber, data) {
    // Save level-specific data
    gameProgress.saveLevelData(levelNumber, data);
}

// Function to load game progress
function loadGameProgress(levelNumber) {
    // Load level-specific data
    return gameProgress.getLevelData(levelNumber);
}


