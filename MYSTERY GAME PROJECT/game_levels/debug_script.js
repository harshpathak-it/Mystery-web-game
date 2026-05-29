// Debug button functionality
document.addEventListener('DOMContentLoaded', function() {
    // Debug button to show current progress
    document.getElementById('debug-btn').addEventListener('click', function() {
        const progress = gameProgress.getProgress();

        // Create a more detailed and formatted message
        let message = '===== MYSTERIO GAME PROGRESS =====\n\n';

        // Show unlocked levels
        message += '🔓 UNLOCKED LEVELS: ' + progress.unlockedLevels.join(', ') + '\n\n';

        // Show completed levels
        message += '✅ LAST COMPLETED: ' + (progress.lastCompletedLevel || 'None') + '\n\n';

        // Show locked levels
        const allLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        const lockedLevels = allLevels.filter(level => !progress.unlockedLevels.includes(level));
        message += '🔒 LOCKED LEVELS: ' + (lockedLevels.length ? lockedLevels.join(', ') : 'None') + '\n\n';

        // Show hint for testing
        message += '-----------------------------------\n';
        message += 'Tip: Complete Level 1 to unlock Level 2';

        alert(message);
    });
});
