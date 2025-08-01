// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Add entrance animations to elements
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    // Create floating particles
    createFloatingParticles();
    
    // Auto-start balloon animation
    setTimeout(() => {
        startBalloonAnimation();
    }, 2000);
});

// Navigation function
function goToPage(page) {
    // Create transition effect
    createPageTransition();
    
    setTimeout(() => {
        window.location.href = page;
    }, 1500);
}

function createPageTransition() {
    const transition = document.createElement('div');
    transition.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, transparent, #667eea);
        z-index: 10000;
        pointer-events: none;
        animation: magicalTransition 1.5s ease-in-out;
    `;
    
    document.body.appendChild(transition);
    
    // Add sparkles during transition
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createTransitionSparkle();
        }, i * 75);
    }
    
    setTimeout(() => {
        document.body.removeChild(transition);
    }, 1500);
}

function createTransitionSparkle() {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        font-size: ${Math.random() * 20 + 15}px;
        z-index: 10001;
        pointer-events: none;
        animation: sparkleExplode 1s ease-out forwards;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 1000);
}

// Function to trigger celebration effects
function triggerCelebration() {
    console.log("Celebration triggered!"); // Debug log
    
    // Create hearts rain
    createHeartsRain();
    
    // Play celebration sound (if available)
    playBirthdaySound();
    
    // Add screen flash effect
    createScreenFlash();
    
    // Create confetti explosion
    createConfetti();
    
    // Animate the button
    animateButton();
    
    // Show special message after effects
    setTimeout(() => {
        showSpecialMessage();
    }, 1500);
    
    // Optional: Navigate to surprise box after celebration (removed immediate redirect)
    // setTimeout(() => {
    //     window.location.href = 'surprise-box.html';
    // }, 5000);
}

// Make sure the function is globally accessible
window.triggerCelebration = triggerCelebration;

// Create hearts rain effect
function createHeartsRain() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartSymbols = ['❤️', '💖', '💕', '💗', '💝', '💘'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
            
            heartsContainer.appendChild(heart);
            
            // Remove heart after animation
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 5000);
        }, i * 100);
    }
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.zIndex = '1000';
            confetti.style.pointerEvents = 'none';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            let position = -10;
            let rotation = 0;
            const fall = setInterval(() => {
                position += 5;
                rotation += 10;
                confetti.style.top = position + 'px';
                confetti.style.transform = `rotate(${rotation}deg)`;
                
                if (position > window.innerHeight) {
                    clearInterval(fall);
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }
            }, 50);
        }, i * 30);
    }
}

// Create screen flash effect
function createScreenFlash() {
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.top = '0';
    flash.style.left = '0';
    flash.style.width = '100%';
    flash.style.height = '100%';
    flash.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
    flash.style.zIndex = '9999';
    flash.style.pointerEvents = 'none';
    flash.style.opacity = '0';
    flash.style.transition = 'opacity 0.3s ease';
    
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        flash.style.opacity = '0';
    }, 200);
    
    setTimeout(() => {
        if (flash.parentNode) {
            flash.parentNode.removeChild(flash);
        }
    }, 500);
}

// Animate button on click
function animateButton() {
    const button = document.querySelector('.birthday-button');
    button.style.transform = 'scale(0.95)';
    button.style.transition = 'transform 0.1s ease';
    
    setTimeout(() => {
        button.style.transform = 'scale(1.05)';
    }, 100);
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
}

// Show special message popup
function showSpecialMessage() {
    const messageDiv = document.createElement('div');
    messageDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            z-index: 10000;
            max-width: 90%;
            animation: popIn 0.5s ease-out;
        ">
            <h2 style="font-family: 'Dancing Script', cursive; font-size: 2.5rem; margin-bottom: 20px;">
                🎉 Surprise! 🎉
            </h2>
            <p style="font-size: 1.2rem; margin-bottom: 20px;">
                You are the most amazing person I know!<br>
                May all your dreams come true! ✨
            </p>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: rgba(255,255,255,0.2);
                border: 2px solid white;
                color: white;
                padding: 10px 20px;
                border-radius: 25px;
                cursor: pointer;
                font-size: 1rem;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='rgba(255,255,255,0.3)'" 
               onmouseout="this.style.background='rgba(255,255,255,0.2)'">
                Close ❤️
            </button>
        </div>
    `;
    
    document.body.appendChild(messageDiv);
}

// Play birthday sound
function playBirthdaySound() {
    // Create a simple audio context for a celebratory sound
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Play a happy melody
        const frequencies = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00];
        
        frequencies.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                oscillator.type = 'sine';
                
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.5);
            }, index * 200);
        });
    } catch (error) {
        console.log('Audio not supported in this browser');
    }
}

// Create floating particles
function createFloatingParticles() {
    const particles = ['✨', '🌟', '💫', '⭐'];
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
        particle.style.position = 'fixed';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.bottom = '-20px';
        particle.style.fontSize = (Math.random() * 10 + 15) + 'px';
        particle.style.zIndex = '5';
        particle.style.pointerEvents = 'none';
        particle.style.animation = `float ${Math.random() * 4 + 6}s linear forwards`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 10000);
    }, 2000);
}

// Start balloon animation
function startBalloonAnimation() {
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach((balloon, index) => {
        balloon.style.animationDelay = (index * 0.5) + 's';
        balloon.style.animationDuration = (Math.random() * 4 + 8) + 's';
    });
}

// Add CSS for pop-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes popIn {
        0% {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
    
    .loaded .star {
        animation-play-state: running;
    }
    
    .loaded .balloon {
        animation-play-state: running;
    }
`;
document.head.appendChild(style);

// Add some interactive hover effects
document.addEventListener('mousemove', function(e) {
    // Create trailing sparkles on mouse move
    if (Math.random() > 0.9) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.fontSize = '12px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.animation = 'twinkle 1s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
});

// Add the CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes magicalTransition {
        0% { transform: scale(0); opacity: 0; }
        50% { transform: scale(2); opacity: 0.8; }
        100% { transform: scale(20); opacity: 0; }
    }
    
    @keyframes sparkleExplode {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        100% { transform: scale(2) rotate(360deg); opacity: 0; }
    }
    
    @keyframes popIn {
        0% {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
    
    .loaded .star {
        animation-play-state: running;
    }
    
    .loaded .balloon {
        animation-play-state: running;
    }
`;
document.head.appendChild(style);

// Add click effect to the whole page
document.addEventListener('click', function(e) {
    if (e.target.className !== 'birthday-button') {
        const ripple = document.createElement('div');
        ripple.style.position = 'fixed';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        ripple.style.width = '0';
        ripple.style.height = '0';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.5)';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        ripple.style.zIndex = '1000';
        
        document.body.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        0% {
            width: 0;
            height: 0;
            opacity: 1;
        }
        100% {
            width: 100px;
            height: 100px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
