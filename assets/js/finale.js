// Navigation function
function goToPage(page) {
    window.location.href = page;
}

// Fireworks animation
function createFireworks() {
    const container = document.querySelector('.fireworks-background');
    
    setInterval(() => {
        const firework = document.createElement('div');
        firework.className = 'firework-explosion';
        firework.style.position = 'absolute';
        firework.style.left = Math.random() * 100 + '%';
        firework.style.top = Math.random() * 100 + '%';
        
        // Create particles
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.borderRadius = '50%';
            particle.style.backgroundColor = getRandomColor();
            particle.style.boxShadow = `0 0 6px ${getRandomColor()}`;
            
            const angle = (i * 30) * Math.PI / 180;
            const velocity = 50 + Math.random() * 50;
            const x = Math.cos(angle) * velocity;
            const y = Math.sin(angle) * velocity;
            
            particle.animate([
                { transform: 'translate(0, 0)', opacity: 1 },
                { transform: `translate(${x}px, ${y}px)`, opacity: 0 }
            ], {
                duration: 1000 + Math.random() * 1000,
                easing: 'ease-out'
            });
            
            firework.appendChild(particle);
        }
        
        container.appendChild(firework);
        
        // Remove firework after animation
        setTimeout(() => {
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 2000);
    }, 1500);
}

// Confetti rain
function createConfetti() {
    const container = document.querySelector('.confetti-container');
    const colors = ['#ff69b4', '#00bfff', '#32cd32', '#ffd700', '#ff6347', '#9370db', '#ff1493'];
    
    setInterval(() => {
        if (container.children.length < 50) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-20px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.opacity = Math.random() * 0.8 + 0.2;
            
            container.appendChild(confetti);
            
            // Animate confetti fall
            const fallDuration = Math.random() * 3 + 3;
            const rotation = Math.random() * 360;
            
            confetti.animate([
                { 
                    transform: 'translateY(-20px) rotate(0deg)', 
                    opacity: confetti.style.opacity 
                },
                { 
                    transform: `translateY(${window.innerHeight + 20}px) rotate(${rotation}deg)`, 
                    opacity: 0 
                }
            ], {
                duration: fallDuration * 1000,
                easing: 'linear'
            });
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, fallDuration * 1000);
        }
    }, 200);
}

// Golden particles
function createGoldenParticles() {
    const container = document.querySelector('.golden-particles');
    
    setInterval(() => {
        if (container.children.length < 30) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '3px';
            particle.style.height = '3px';
            particle.style.background = '#ffd700';
            particle.style.borderRadius = '50%';
            particle.style.boxShadow = '0 0 6px #ffd700';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.opacity = Math.random() * 0.8 + 0.2;
            
            container.appendChild(particle);
            
            // Animate particle
            particle.animate([
                { 
                    transform: 'scale(0) translateY(0px)', 
                    opacity: 1 
                },
                { 
                    transform: 'scale(1) translateY(-100px)', 
                    opacity: 0 
                }
            ], {
                duration: 4000,
                easing: 'ease-out'
            });
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 4000);
        }
    }, 300);
}

// Interactive candle blowing
let blownCandles = 0;
const totalCandles = 4;

function initializeCandleBlowing() {
    const flames = document.querySelectorAll('.candle-flame');
    
    flames.forEach((flame, index) => {
        flame.addEventListener('click', function() {
            if (!this.classList.contains('blown-out')) {
                // Blow out candle
                this.classList.add('blown-out');
                blownCandles++;
                
                // Create smoke effect
                createSmokeEffect(this);
                
                // Play blow sound effect (if available)
                playBlowSound();
                
                // Check if all candles are blown out
                if (blownCandles === totalCandles) {
                    showWishMessage();
                    createWishParticles();
                }
            }
        });
        
        // Add hover effect
        flame.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.filter = 'brightness(1.3)';
        });
        
        flame.addEventListener('mouseleave', function() {
            if (!this.classList.contains('blown-out')) {
                this.style.transform = 'scale(1)';
                this.style.filter = 'brightness(1)';
            }
        });
    });
}

// Create smoke effect when candle is blown
function createSmokeEffect(candle) {
    const smoke = document.createElement('div');
    const rect = candle.getBoundingClientRect();
    
    smoke.style.position = 'fixed';
    smoke.style.left = rect.left + rect.width / 2 + 'px';
    smoke.style.top = rect.top + 'px';
    smoke.style.width = '20px';
    smoke.style.height = '20px';
    smoke.style.background = 'rgba(200, 200, 200, 0.7)';
    smoke.style.borderRadius = '50%';
    smoke.style.pointerEvents = 'none';
    smoke.style.zIndex = '10000';
    
    document.body.appendChild(smoke);
    
    // Animate smoke
    smoke.animate([
        { 
            transform: 'translateY(0) scale(0.5)', 
            opacity: 0.7 
        },
        { 
            transform: 'translateY(-50px) scale(2)', 
            opacity: 0 
        }
    ], {
        duration: 2000,
        easing: 'ease-out'
    });
    
    setTimeout(() => {
        if (smoke.parentNode) {
            smoke.parentNode.removeChild(smoke);
        }
    }, 2000);
}

// Show wish message when all candles are blown
function showWishMessage() {
    const wishMessage = document.getElementById('wishMessage');
    wishMessage.classList.remove('hidden');
    
    // Add extra celebration
    setTimeout(() => {
        createMegaFireworks();
    }, 1000);
}

// Create wish particles
function createWishParticles() {
    const colors = ['#ffd700', '#ff69b4', '#00bfff', '#32cd32', '#ff6347'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.innerHTML = '✨';
            particle.style.position = 'fixed';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = window.innerHeight + 'px';
            particle.style.fontSize = Math.random() * 20 + 20 + 'px';
            particle.style.color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '10000';
            
            document.body.appendChild(particle);
            
            // Animate particle
            particle.animate([
                { 
                    transform: 'translateY(0) rotate(0deg)', 
                    opacity: 1 
                },
                { 
                    transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`, 
                    opacity: 0 
                }
            ], {
                duration: 3000,
                easing: 'ease-out'
            });
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 3000);
        }, i * 100);
    }
}

// Function to blow out all candles at once
function blowAllCandles() {
    const flames = document.querySelectorAll('.candle-flame');
    
    flames.forEach((flame, index) => {
        if (!flame.classList.contains('blown-out')) {
            // Delay each candle blow out for visual effect
            setTimeout(() => {
                flame.classList.add('blown-out');
                blownCandles++;
                
                // Create smoke effect
                createSmokeEffect(flame);
                
                // Play blow sound effect
                playBlowSound();
                
                // Check if all candles are blown out after the last one
                if (blownCandles === totalCandles) {
                    setTimeout(() => {
                        showWishMessage();
                        createWishParticles();
                    }, 500);
                }
            }, index * 300); // 300ms delay between each candle
        }
    });
}

// Create mega fireworks
function createMegaFireworks() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.style.position = 'fixed';
            firework.style.left = Math.random() * window.innerWidth + 'px';
            firework.style.top = Math.random() * window.innerHeight + 'px';
            firework.style.pointerEvents = 'none';
            firework.style.zIndex = '10000';
            
            // Create burst effect
            for (let j = 0; j < 20; j++) {
                const burst = document.createElement('div');
                burst.style.position = 'absolute';
                burst.style.width = '6px';
                burst.style.height = '6px';
                burst.style.backgroundColor = getRandomColor();
                burst.style.borderRadius = '50%';
                burst.style.boxShadow = `0 0 10px ${getRandomColor()}`;
                
                const angle = (j * 18) * Math.PI / 180;
                const distance = 80 + Math.random() * 40;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                
                burst.animate([
                    { transform: 'translate(0, 0) scale(0)', opacity: 1 },
                    { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0.5 },
                    { transform: `translate(${x * 1.5}px, ${y * 1.5}px) scale(0)`, opacity: 0 }
                ], {
                    duration: 1500,
                    easing: 'ease-out'
                });
                
                firework.appendChild(burst);
            }
            
            document.body.appendChild(firework);
            
            setTimeout(() => {
                if (firework.parentNode) {
                    firework.parentNode.removeChild(firework);
                }
            }, 2000);
        }, i * 300);
    }
}

// Play blow sound effect
function playBlowSound() {
    // Create a simple audio context for sound effect
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.3);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// Restart journey function
function restartJourney() {
    // Create final celebration
    createMegaFireworks();
    
    // Show restart message
    const message = document.createElement('div');
    message.innerHTML = `
        <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                    background: linear-gradient(135deg, #667eea, #764ba2); 
                    padding: 40px; border-radius: 25px; text-align: center; 
                    box-shadow: 0 25px 50px rgba(0,0,0,0.4); z-index: 10001;
                    font-family: 'Dancing Script', cursive; color: white;">
            <h2 style="font-size: 2.5rem; margin-bottom: 20px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
                🎪 Ready for Another Magical Journey? 🎪
            </h2>
            <p style="font-size: 1.3rem; margin-bottom: 30px; line-height: 1.6;">
                The magic never ends! Let's experience all the love and joy once more! ✨
            </p>
            <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                <button onclick="goToPage('welcome.html')" 
                        style="background: #32CD32; border: none; padding: 15px 30px; 
                               border-radius: 25px; font-size: 1.2rem; cursor: pointer;
                               box-shadow: 0 5px 15px rgba(0,0,0,0.2); color: white;">
                    🚀 Start Again
                </button>
                <button onclick="this.parentNode.parentNode.parentNode.remove()" 
                        style="background: #FF6B6B; border: none; padding: 15px 30px; 
                               border-radius: 25px; font-size: 1.2rem; cursor: pointer;
                               box-shadow: 0 5px 15px rgba(0,0,0,0.2); color: white;">
                    Stay Here 💖
                </button>
            </div>
        </div>
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                    background: rgba(0,0,0,0.6); z-index: 10000;" 
                    onclick="this.parentNode.remove()"></div>
    `;
    document.body.appendChild(message);
}

// Get random color for effects
function getRandomColor() {
    const colors = ['#ff69b4', '#00bfff', '#32cd32', '#ffd700', '#ff6347', '#9370db', '#ff1493', '#ffa500'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Animate recap items on scroll
function animateRecapItems() {
    const recapItems = document.querySelectorAll('.recap-item');
    
    recapItems.forEach((item, index) => {
        item.style.setProperty('--item-index', index);
        
        // Add staggered animation
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 200 + 1000);
    });
}

// Animate emoji celebration
function animateEmojiCelebration() {
    const emojis = document.querySelectorAll('.celebrate-emoji');
    
    emojis.forEach((emoji, index) => {
        emoji.style.setProperty('--emoji-index', index);
    });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Start all animations
    createFireworks();
    createConfetti();
    createGoldenParticles();
    initializeCandleBlowing();
    animateRecapItems();
    animateEmojiCelebration();
    
    // Add scroll reveal effects
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.celebration-section, .final-message-section, .interactive-cake-section, .restart-section, .thank-you-section').forEach(el => {
        observer.observe(el);
    });
    
    // Add special effects to title
    const title = document.querySelector('.finale-title');
    if (title) {
        title.addEventListener('mouseover', function() {
            createTitleSparkles();
        });
    }
    
    // Auto-restart animations periodically
    setInterval(() => {
        if (Math.random() > 0.7) {
            createMegaFireworks();
        }
    }, 10000);
});

// Create sparkles around title
function createTitleSparkles() {
    const title = document.querySelector('.finale-title');
    const rect = title.getBoundingClientRect();
    
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
        sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
        sparkle.style.fontSize = Math.random() * 15 + 10 + 'px';
        sparkle.style.color = getRandomColor();
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '10000';
        
        document.body.appendChild(sparkle);
        
        sparkle.animate([
            { 
                transform: 'scale(0) rotate(0deg)', 
                opacity: 1 
            },
            { 
                transform: 'scale(1.5) rotate(180deg)', 
                opacity: 0 
            }
        ], {
            duration: 1500,
            easing: 'ease-out'
        });
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }
}
