// Create mysterious floating particles
document.addEventListener('DOMContentLoaded', function() {
    const particlesContainer = document.getElementById('particles-container');
    const mysteriousSymbols = ['✧', '✦', '★', '✩', '✫', '✬', '✭', '✮', '✯', '✰', '♠', '♣', '☽', '☾', '♆', '♇', '⚜', '⚝'];
    const particleCount = 30;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, mysteriousSymbols);
    }

    // Add click effect to title
    document.querySelectorAll('.letter').forEach(letter => {
        letter.addEventListener('click', function() {
            // Create burst of particles on click
            for (let i = 0; i < 10; i++) {
                const rect = this.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                createBurstParticle(centerX, centerY);
            }

            // Sound effect removed
        });
    });

    // Add New Game button functionality
    const newGameBtn = document.getElementById('new-game-btn');
    if (newGameBtn) {
        newGameBtn.addEventListener('click', function() {
            // Star burst effect removed as requested

            // Sound removed as requested

            // Add button press animation
            this.classList.add('pressed');
            setTimeout(() => {
                this.classList.remove('pressed');
            }, 200);

            // Show a message that game is starting
            showGameStartingMessage();

            // Navigate to the levels page after the message is shown
            setTimeout(() => {
                window.location.href = 'levels.html';
            }, 3500); // Wait for the message animation to complete (3000ms) + a little extra
        });
    }

    // Add Instructions button functionality
    const instructionsBtn = document.getElementById('instructions-btn');
    if (instructionsBtn) {
        instructionsBtn.addEventListener('click', function() {
            // Add button press animation
            this.classList.add('pressed');
            setTimeout(() => {
                this.classList.remove('pressed');
            }, 200);

            // Navigate to instructions page
            window.location.href = 'instructions.html';
        });
    }

    // Add Settings button functionality
    const settingsBtn = document.getElementById('settings-btn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', function() {
            // Add button press animation
            this.classList.add('pressed');
            setTimeout(() => {
                this.classList.remove('pressed');
            }, 200);

            // Log instead of showing a box
            console.log('Settings button clicked');

            // You can add custom functionality here
            // For example, change the page content to show settings
            // But don't show a message box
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

// Function to create burst particles on click
function createBurstParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = '✨';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.fontSize = `${Math.random() * 1.5 + 0.5}rem`;
    particle.style.position = 'fixed';
    particle.style.opacity = '1';
    particle.style.animation = 'none';

    // Random direction burst
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 100 + 50;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;

    document.body.appendChild(particle);

    // Animate the burst
    let start = null;
    const duration = 1000; // 1 second

    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = (timestamp - start) / duration;

        if (progress < 1) {
            const moveX = vx * progress;
            const moveY = vy * progress;
            particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
            particle.style.opacity = 1 - progress;
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    }

    requestAnimationFrame(animate);
}

// Function to play mysterious sound - removed

// Game start sound function removed as requested

// Function to show game starting message
function showGameStartingMessage() {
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
    messageContainer.style.fontSize = '2rem';
    messageContainer.style.fontFamily = "'Cinzel Decorative', serif";
    messageContainer.style.textAlign = 'center';
    messageContainer.style.zIndex = '100';
    messageContainer.style.opacity = '0';
    messageContainer.style.transition = 'opacity 0.5s ease';
    messageContainer.style.boxShadow = '0 0 20px rgba(138, 43, 226, 0.7)';
    messageContainer.style.textShadow = '0 0 10px rgba(138, 43, 226, 0.7)';

    // Add message text
    messageContainer.innerHTML = 'Entering the Mystery...<br><span style="font-size: 1.2rem; opacity: 0.8;">Prepare yourself for the unknown</span>';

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
    }, 3000);
}