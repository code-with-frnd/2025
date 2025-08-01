// Gift box interactions
document.addEventListener('DOMContentLoaded', function() {
    const giftBoxes = document.querySelectorAll('.gift-box.magical-gift');
    
    giftBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            playHoverSound();
        });
    });
    
    // Initialize background animations
    createFloatingGifts();
    createSparkles();
});

// Main function to open gift modal - this is called by the HTML onclick
function openGift(giftType) {
    const modal = document.getElementById('giftModal');
    const giftContent = document.getElementById('giftContent');
    
    if (modal && giftContent) {
        // Set the gift content based on type
        setGiftContent(giftType, giftContent);
        
        // Show modal with animation
        modal.style.display = 'block';
        createModalEntrance(modal);
    }
}

// Function to open mystery box - called by HTML onclick
function openMysteryBox() {
    const modal = document.getElementById('mysteryModal');
    
    if (modal) {
        modal.style.display = 'block';
        createModalEntrance(modal);
        createCelebrationEffect();
    }
}

// Close gift modal
function closeGift() {
    const modal = document.getElementById('giftModal');
    if (modal) {
        createModalExit(modal);
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Close mystery box modal
function closeMysteryBox() {
    const modal = document.getElementById('mysteryModal');
    if (modal) {
        createModalExit(modal);
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Set gift content based on gift type
function setGiftContent(giftType, container) {
    let content = '';
    
    switch(giftType) {
        case 'photo-album':
            content = `
                <div class="modal-header">
                    <h2>📸 Photo Album</h2>
                </div>
                <div class="photos-gallery">
                    <div class="photo-frame">
                        <div class="photo-placeholder">
                            <div class="photo-icon">📷</div>
                            <p>Memory 1</p>
                            <small>A beautiful moment captured</small>
                        </div>
                    </div>
                    <div class="photo-frame">
                        <div class="photo-placeholder">
                            <div class="photo-icon">🌅</div>
                            <p>Memory 2</p>
                            <small>Sunrise of friendship</small>
                        </div>
                    </div>
                    <div class="photo-frame">
                        <div class="photo-placeholder">
                            <div class="photo-icon">🎉</div>
                            <p>Memory 3</p>
                            <small>Celebration moments</small>
                        </div>
                    </div>
                    <div class="photo-frame">
                        <div class="photo-placeholder">
                            <div class="photo-icon">🌸</div>
                            <p>Memory 4</p>
                            <small>Blossoming memories</small>
                        </div>
                    </div>
                </div>
                <p style="text-align: center; margin-top: 20px; color: #666;">These represent all the wonderful memories we've shared and those yet to come!</p>
            `;
            break;
            
        case 'promises':
            content = `
                <div class="modal-header">
                    <h2>🤝 My Promises</h2>
                </div>
                <div class="promises-container">
                    <div class="promise">
                        <h3>🌟 I Promise to Always Support You</h3>
                        <p>In good times and challenging times, I'll be here to cheer you on and help you through whatever comes your way.</p>
                    </div>
                    <div class="promise">
                        <h3>💫 I Promise to Celebrate Your Wins</h3>
                        <p>Every achievement, big or small, deserves to be celebrated. I'll always be your biggest cheerleader!</p>
                    </div>
                    <div class="promise">
                        <h3>🤗 I Promise to Be a Good Friend</h3>
                        <p>To listen when you need to talk, to laugh with you, and to create more beautiful memories together.</p>
                    </div>
                    <div class="promise">
                        <h3>✨ I Promise to Remember Your Special Days</h3>
                        <p>Birthdays, achievements, and important moments - they all matter and I'll be there to celebrate with you.</p>
                    </div>
                </div>
            `;
            break;
            
        case 'dreams':
            content = `
                <div class="modal-header">
                    <h2>🌟 Shared Dreams</h2>
                </div>
                <div class="dreams-container">
                    <div class="dream">
                        <h3>🎯 Your Goals</h3>
                        <p>I believe in all your dreams and goals. Whatever you set your mind to, I know you can achieve it because you're incredible!</p>
                    </div>
                    <div class="dream">
                        <h3>🌈 Adventures Ahead</h3>
                        <p>I hope this new year brings you amazing adventures, new experiences, and opportunities to grow and shine even brighter.</p>
                    </div>
                    <div class="dream">
                        <h3>💖 Happiness</h3>
                        <p>My biggest dream for you is simple: that you find joy in every day and know how truly special you are.</p>
                    </div>
                    <div class="dream">
                        <h3>🌟 The Future</h3>
                        <p>Whatever the future holds, I hope it's filled with laughter, love, success, and all the beautiful things you deserve.</p>
                    </div>
                </div>
            `;
            break;
            
        case 'smile':
            content = `
                <div class="modal-header">
                    <h2>😊 Making You Smile</h2>
                </div>
                <div class="smile-container">
                    <div class="smile-message">
                        <div class="smile-emoji">😊</div>
                        <h3>I Want to Make Your Day the Best!</h3>
                        <p>My goal today is simple - to put the biggest, brightest smile on your face! You deserve all the happiness in the world, and I hope this special day brings you endless joy and laughter.</p>
                    </div>
                    <div class="best-day-wishes">
                        <div class="wish-item">
                            <span class="wish-icon">🌟</span>
                            <p>May every moment today sparkle with joy</p>
                        </div>
                        <div class="wish-item">
                            <span class="wish-icon">🎉</span>
                            <p>May your laughter echo throughout the day</p>
                        </div>
                        <div class="wish-item">
                            <span class="wish-icon">💫</span>
                            <p>May all your birthday wishes come true</p>
                        </div>
                        <div class="wish-item">
                            <span class="wish-icon">🌈</span>
                            <p>May this be your most amazing day yet</p>
                        </div>
                    </div>
                    <div class="smile-buttons">
                        <button onclick="sendSmile('morning')" class="smile-btn morning">🌅 Morning Smile</button>
                        <button onclick="sendSmile('celebration')" class="smile-btn celebration">🎉 Party Smile</button>
                        <button onclick="sendSmile('happy')" class="smile-btn happy">😄 Happy Smile</button>
                        <button onclick="sendSmile('grateful')" class="smile-btn grateful">🙏 Grateful Smile</button>
                    </div>
                    <div id="smileMessage" style="display: none; margin-top: 20px; padding: 15px; background: rgba(255,215,0,0.1); border-radius: 10px; text-align: center;"></div>
                </div>
            `;
            break;
            
        default:
            content = `
                <div class="modal-header">
                    <h2>🎁 Special Gift</h2>
                </div>
                <p>This is a special surprise just for you! 🎉</p>
            `;
    }
    
    container.innerHTML = content;
}

// Function to send different types of smiles
function sendSmile(type) {
    const messageDiv = document.getElementById('smileMessage');
    let message = '';
    
    switch(type) {
        case 'morning':
            message = '🌅 Sending you sunshine and morning smiles to start your special day perfectly!';
            break;
        case 'celebration':
            message = '🎉 Here\'s a big celebration smile because today is all about YOU!';
            break;
        case 'happy':
            message = '😄 The happiest smile just for you - may it brighten your entire day!';
            break;
        case 'grateful':
            message = '🙏 A grateful smile because I\'m so thankful to celebrate this day with you!';
            break;
    }
    
    messageDiv.innerHTML = `<p style="color: #ff6b6b; font-weight: bold;">${message}</p>`;
    messageDiv.style.display = 'block';
    
    // Add sparkle effect
    createSparkleEffect();
}

// Modal entrance animation
function createModalEntrance(modal) {
    const content = modal.querySelector('.modal-content');
    content.style.transform = 'scale(0.8) translateY(-50px)';
    content.style.opacity = '0';
    
    setTimeout(() => {
        content.style.transition = 'all 0.3s ease-out';
        content.style.transform = 'scale(1) translateY(0)';
        content.style.opacity = '1';
    }, 50);
}

// Modal exit animation
function createModalExit(modal) {
    const content = modal.querySelector('.modal-content');
    content.style.transition = 'all 0.3s ease-in';
    content.style.transform = 'scale(0.8) translateY(-50px)';
    content.style.opacity = '0';
}

// Send hug function
function sendHug(timeOfDay) {
    const hugMessage = document.getElementById('hugMessage');
    let message = '';
    
    switch(timeOfDay) {
        case 'morning':
            message = '🌅 Good morning hug sent! May your day be filled with sunshine and smiles! ☀️';
            break;
        case 'afternoon':
            message = '🌞 Afternoon hug delivered! Hope you\'re having a wonderful day! 🌻';
            break;
        case 'evening':
            message = '🌅 Evening hug wrapped around you! Time to relax and feel loved! 🌙';
            break;
        case 'goodnight':
            message = '🌙 Goodnight hug tucking you in! Sweet dreams, beautiful! ✨';
            break;
    }
    
    hugMessage.innerHTML = `<div style="background: linear-gradient(135deg, #FFD700, #FFA500); 
                                     padding: 20px; border-radius: 15px; margin-top: 20px;
                                     box-shadow: 0 10px 20px rgba(0,0,0,0.2);">
                                <h4 style="color: #8B0000; margin-bottom: 10px;">🤗 Hug Sent!</h4>
                                <p style="color: #8B0000; font-weight: 600;">${message}</p>
                            </div>`;
    
    hugMessage.style.display = 'block';
    
    // Create floating hearts
    createHugHearts();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        hugMessage.style.display = 'none';
    }, 5000);
}

// Create floating hearts for hugs
function createHugHearts() {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💕';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight + 'px';
            heart.style.fontSize = Math.random() * 10 + 15 + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '10000';
            
            document.body.appendChild(heart);
            
            // Animate heart
            heart.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`, opacity: 0 }
            ], {
                duration: 3000,
                easing: 'ease-out'
            });
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 3000);
        }, i * 100);
    }
}

// Navigate to finale
function goToFinale() {
    // Create celebration effect
    createFinalCelebration();
    
    setTimeout(() => {
        if (window.location.pathname.includes('/pages/')) {
            window.location.href = 'finale.html';
        } else {
            window.location.href = 'pages/finale.html';
        }
    }, 1500);
}

// Create final celebration
function createFinalCelebration() {
    // Create confetti explosion
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.width = Math.random() * 8 + 4 + 'px';
            confetti.style.height = Math.random() * 8 + 4 + 'px';
            confetti.style.backgroundColor = getRandomColor();
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '10000';
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            const fallDuration = Math.random() * 2 + 2;
            confetti.animate([
                { transform: 'translateY(-10px) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight + 20}px) rotate(360deg)`, opacity: 0 }
            ], {
                duration: fallDuration * 1000,
                easing: 'linear'
            });
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, fallDuration * 1000);
        }, i * 20);
    }
    
    // Play celebration sound
    playCelebrationSound();
}

// Create celebration effect for mystery box
function createCelebrationEffect() {
    // Create confetti explosion
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.width = Math.random() * 8 + 4 + 'px';
            confetti.style.height = Math.random() * 8 + 4 + 'px';
            confetti.style.backgroundColor = getRandomColor();
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '10000';
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            const fallDuration = Math.random() * 2 + 2;
            confetti.animate([
                { transform: 'translateY(-10px) rotate(0deg)', opacity: 1 },
                { transform: `translateY(${window.innerHeight + 20}px) rotate(360deg)`, opacity: 0 }
            ], {
                duration: fallDuration * 1000,
                easing: 'linear'
            });
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, fallDuration * 1000);
        }, i * 20);
    }
    
    // Play celebration sound
    playCelebrationSound();
}

// Background animations for floating gifts
function createFloatingGifts() {
    const giftsContainer = document.querySelector('.gifts-container');
    if (!giftsContainer) return;
    
    // Add animation to existing floating gifts
    const existingGifts = document.querySelectorAll('.floating-gift');
    existingGifts.forEach((gift, index) => {
        gift.style.animation = `floatGift ${3 + index}s ease-in-out infinite`;
        gift.style.animationDelay = `${index * 0.5}s`;
    });
}

function createSparkles() {
    // Create sparkles around the page randomly
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = Math.random() * window.innerWidth + 'px';
        sparkle.style.top = Math.random() * window.innerHeight + 'px';
        sparkle.style.fontSize = Math.random() * 8 + 12 + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1';
        sparkle.style.opacity = '0.7';
        
        document.body.appendChild(sparkle);
        
        // Animate sparkle
        sparkle.animate([
            { transform: 'scale(0) rotate(0deg)', opacity: 0.7 },
            { transform: 'scale(1.5) rotate(180deg)', opacity: 0 }
        ], {
            duration: 2000,
            easing: 'ease-out'
        });
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }, 3000);
}

// Sound effects
function playHoverSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        // Audio not supported
    }
}

function playCelebrationSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create multiple tones for celebration
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                
                const frequency = 300 + (i * 100);
                oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
                
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
            }, i * 100);
        }
    } catch (e) {
        // Audio not supported
    }
}

// Utility functions
function getRandomColor() {
    const colors = ['#ff69b4', '#00bfff', '#32cd32', '#ffd700', '#ff6347', '#9370db', '#ff1493'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Close modals when clicking outside
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal[style*="block"]');
        openModals.forEach(modal => {
            modal.style.display = 'none';
        });
    }
});

// Initialize gift box hover effects
document.addEventListener('DOMContentLoaded', function() {
    const giftBoxes = document.querySelectorAll('.gift-box-3d');
    
    giftBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'rotateY(10deg) rotateX(10deg) scale(1.05)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
        });
    });
});
