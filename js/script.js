document.addEventListener('DOMContentLoaded', function() {
    // Game variables
    let randomNumber;
    let attempts = 0;
    const minNum = 1;
    const maxNum = 100;
    const guessInput = document.getElementById('guessInput');
    const checkBtn = document.getElementById('checkBtn');
    const resetBtn = document.getElementById('resetBtn');
    const message = document.getElementById('message');
    const attemptsCount = document.getElementById('attemptsCount');
    const winModal = document.getElementById('winModal');
    const finalAttempts = document.getElementById('finalAttempts');
    const playAgainBtn = document.getElementById('playAgainBtn');
    
    // Initialize game
    function initGame() {
        randomNumber = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
        attempts = 0;
        attemptsCount.textContent = attempts;
        guessInput.value = '';
        message.textContent = '';
        message.className = 'message';
        guessInput.focus();
        console.log('Random number:', randomNumber); // For debugging
    }
    
    // Show message
    function showMessage(text, type) {
        message.textContent = text;
        message.className = `message ${type} show`;
    }
    
    // Create confetti effect
    function createConfetti() {
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = Math.random() * 100 + 'vh';
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            document.body.appendChild(confetti);
            
            // Animate confetti
            const animation = confetti.animate([
                { 
                    transform: `translate(0, 0) rotate(0deg)`, 
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.random() * 200 - 100}px, ${window.innerHeight}px) rotate(${Math.random() * 360}deg)`, 
                    opacity: 0 
                }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.1, 0.8, 0.9, 0.1)'
            });
            
            animation.onfinish = () => {
                document.body.removeChild(confetti);
            };
        }
    }
    
    // Show win modal
    function showWinModal() {
        finalAttempts.textContent = attempts;
        winModal.classList.add('show');
        createConfetti();
    }
    
    // Hide win modal
    function hideWinModal() {
        winModal.classList.remove('show');
    }
    
    // Check guess
    function checkGuess() {
        const userGuess = parseInt(guessInput.value);
        
        // Validate input
        if (isNaN(userGuess) || userGuess < minNum || userGuess > maxNum) {
            showMessage(`Please enter a valid number between ${minNum} and ${maxNum}`, 'error');
            guessInput.value = '';
            guessInput.focus();
            return;
        }
        
        attempts++;
        attemptsCount.textContent = attempts;
        
        // Check the guess
        if (userGuess === randomNumber) {
            showMessage(`Congratulations! You guessed it! The number was ${randomNumber}`, 'success');
            setTimeout(showWinModal, 1000);
        } else if (userGuess < randomNumber) {
            showMessage('Too low! Try a higher number.', 'warning');
            guessInput.value = '';
            guessInput.focus();
        } else {
            showMessage('Too high! Try a lower number.', 'warning');
            guessInput.value = '';
            guessInput.focus();
        }
    }
    
    // Event listeners
    checkBtn.addEventListener('click', checkGuess);
    
    guessInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkGuess();
        }
    });
    
    resetBtn.addEventListener('click', initGame);
    
    playAgainBtn.addEventListener('click', function() {
        hideWinModal();
        initGame();
    });
    
    // Initialize game on load
    initGame();
    
    // Add floating animation to container
    let animationFrame;
    function floatAnimation() {
        const container = document.querySelector('.container');
        const offset = Math.sin(Date.now() / 1000) * 5;
        container.style.transform = `translateY(${offset}px)`;
        animationFrame = requestAnimationFrame(floatAnimation);
    }
    floatAnimation();
    
    // Clean up animation on page hide
    window.addEventListener('beforeunload', function() {
        cancelAnimationFrame(animationFrame);
    });
});