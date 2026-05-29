// Matrix Injector - Adds matrix content to level1.html without modifying the original file
(function() {
    // Create a style element for the matrix CSS
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        /* Matrix Table Styles */
        #matrix-container {
            padding: 0;
            width: 100%;
            display: flex;
            justify-content: center;
        }

        .matrix {
            border-collapse: collapse;
            background-color: rgba(0, 0, 0, 0.7);
            color: white;
            border: 1px solid rgba(138, 43, 226, 0.5);
            font-family: 'Cinzel Decorative', serif;
        }

        .matrix th, .matrix td {
            padding: 10px;
            border: 1px solid rgba(138, 43, 226, 0.5);
            text-align: center;
            min-width: 40px;
            min-height: 40px;
        }

        .matrix th {
            background-color: rgba(0, 0, 0, 0.8);
        }

        .matrix td {
            cursor: pointer;
            transition: background-color 0.3s ease;
        }

        .matrix td:hover {
            background-color: rgba(138, 43, 226, 0.2);
        }

        .matrix td.marked {
            background-color: rgba(138, 43, 226, 0.3);
        }

        .vertical-text {
            writing-mode: vertical-lr;
            transform: rotate(180deg);
            padding: 15px 5px;
        }
    `;
    document.head.appendChild(styleElement);

    // Function to inject the matrix HTML
    function injectMatrix() {
        // Wait for the page to fully load
        if (document.readyState === 'complete') {
            // Find the flip-cards-container
            const flipCardsContainer = document.querySelector('.flip-cards-container');
            
            if (flipCardsContainer) {
                // Create the matrix container
                const matrixContainer = document.createElement('div');
                matrixContainer.id = 'matrix-container';
                
                // Add the matrix HTML
                matrixContainer.innerHTML = `
                    <table class="matrix">
                        <tr>
                            <th colspan="5">SUSPECTS</th>
                            <th colspan="3">LOCATIONS</th>
                        </tr>
                        <tr>
                            <th></th>
                            <th></th>
                            <th>🎩</th>
                            <th>🎬</th>
                            <th>✍️</th>
                            <th>🛁</th>
                            <th>🛏️</th>
                            <th>📺</th>
                        </tr>
                        <tr>
                            <th rowspan="3" class="vertical-text">WEAPONS</th>
                            <th>🍴</th>
                            <td></td><td></td><td></td><td></td><td></td><td></td>
                        </tr>
                        <tr>
                            <th>🔧</th>
                            <td></td><td></td><td></td><td></td><td></td><td></td>
                        </tr>
                        <tr>
                            <th>🕯️</th>
                            <td></td><td></td><td></td><td></td><td></td><td></td>
                        </tr>
                        <tr>
                            <th rowspan="3" class="vertical-text">LOCATIONS</th>
                            <th>🛁</th>
                            <td></td><td></td><td></td><td></td><td></td><td></td>
                        </tr>
                        <tr>
                            <th>🛏️</th>
                            <td></td><td></td><td></td><td></td><td></td><td></td>
                        </tr>
                        <tr>
                            <th>📺</th>
                            <td></td><td></td><td></td><td></td><td></td><td></td>
                        </tr>
                    </table>
                `;
                
                // Insert the matrix after the flip-cards-container
                flipCardsContainer.parentNode.insertBefore(matrixContainer, flipCardsContainer.nextSibling);
                
                // Add click handlers for matrix cells
                const cells = document.querySelectorAll('.matrix td');
                cells.forEach(cell => {
                    cell.addEventListener('click', function() {
                        // Toggle X mark and background color when cell is clicked
                        if (this.textContent === 'X') {
                            this.textContent = '';
                            this.classList.remove('marked');
                        } else {
                            this.textContent = 'X';
                            this.classList.add('marked');
                            
                            // Play a click sound
                            const clickSound = new Audio('https://www.soundjay.com/buttons/button-30.mp3');
                            clickSound.volume = 0.5;
                            clickSound.play();
                        }
                    });
                });
                
                // Add double-click handler to clear all marks
                document.querySelector('.matrix').addEventListener('dblclick', function(e) {
                    // Prevent the click event from also firing
                    e.preventDefault();
                    
                    // Clear all X marks
                    const markedCells = document.querySelectorAll('.matrix td.marked');
                    markedCells.forEach(cell => {
                        cell.textContent = '';
                        cell.classList.remove('marked');
                    });
                    
                    // Play a clear sound
                    const clearSound = new Audio('https://www.soundjay.com/buttons/button-21.mp3');
                    clearSound.volume = 0.5;
                    clearSound.play();
                });
            }
        } else {
            // If the page isn't fully loaded yet, try again in a moment
            setTimeout(injectMatrix, 100);
        }
    }

    // Start the injection process
    injectMatrix();
})();
