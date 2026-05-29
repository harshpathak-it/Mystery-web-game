// Enhanced script for the home page

document.addEventListener('DOMContentLoaded', function() {
    // Add touch effect
    addTouchEffect();
});

// Function to add touch effect
function addTouchEffect() {
    document.addEventListener('mousemove', function(e) {
        document.documentElement.style.setProperty('--x', e.clientX + 'px');
        document.documentElement.style.setProperty('--y', e.clientY + 'px');
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.add('touch-effect');
    });

    document.addEventListener('mouseup', function() {
        document.body.classList.remove('touch-effect');
    });

    // Touch support for mobile
    document.addEventListener('touchmove', function(e) {
        if (e.touches.length > 0) {
            document.documentElement.style.setProperty('--x', e.touches[0].clientX + 'px');
            document.documentElement.style.setProperty('--y', e.touches[0].clientY + 'px');
        }
    });

    document.addEventListener('touchstart', function() {
        document.body.classList.add('touch-effect');
    });

    document.addEventListener('touchend', function() {
        document.body.classList.remove('touch-effect');
    });
}


