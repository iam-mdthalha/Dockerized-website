let clickCount = 0;

document.getElementById('clickBtn').addEventListener('click', function() {
    clickCount++;
    const message = document.getElementById('message');
    
    if (clickCount === 1) {
        message.textContent = '🎉 Great! You clicked the button!';
    } else if (clickCount === 5) {
        message.textContent = '🚀 Wow! 5 clicks! You\'re on fire!';
    } else if (clickCount === 10) {
        message.textContent = '🏆 10 clicks! Docker master achieved!';
    } else if (clickCount > 10) {
        message.textContent = `💯 ${clickCount} clicks! You really love Docker!`;
    } else {
        message.textContent = `👆 Click count: ${clickCount}`;
    }
});