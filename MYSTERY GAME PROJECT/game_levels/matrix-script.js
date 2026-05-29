// Matrix Table JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Function to initialize the matrix functionality
    function initializeMatrix() {
        // Add click handlers for matrix cells
        const cells = document.querySelectorAll('.matrix td');

        if (cells.length === 0) {
            // If cells aren't loaded yet, try again in a moment
            setTimeout(initializeMatrix, 100);
            return;
        }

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
        const matrix = document.querySelector('.matrix');
        if (matrix) {
            matrix.addEventListener('dblclick', function(e) {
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
    }

    // Start initialization after a short delay to ensure content is loaded
    setTimeout(initializeMatrix, 500);
});
