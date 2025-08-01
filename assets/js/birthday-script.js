// Navigation function
function goToPage(page) {
    window.location.href = page;
}

// Stars animation
function createStars() {
    const starsContainer = document.getElementById('stars-container');
    const numberOfStars = 100;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        starsContainer.appendChild(star);
    }
}

// Balloons animation
function createBalloons() {
    const balloonsContainer = document.getElementById('balloons-container');
    const balloonColors = ['balloon-red', 'balloon-blue', 'balloon-pink', 'balloon-yellow'];
    
    setInterval(() => {
        if (balloonsContainer.children.length < 10) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon', balloonColors[Math.floor(Math.random() * balloonColors.length)]);
            balloon.style.left = Math.random() * 100 + '%';
            balloon.style.animationDuration = (Math.random() * 3 + 4) + 's';
            balloonsContainer.appendChild(balloon);

            // Remove balloon after animation
            setTimeout(() => {
                if (balloon.parentNode) {
                    balloon.parentNode.removeChild(balloon);
                }
            }, 8000);
        }
    }, 2000);
}

// Hearts rain animation
function createHeartsRain() {
    const heartsContainer = document.getElementById('hearts-container');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '♥';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        const colors = ['#e74c3c', '#ff69b4', '#ff1493', '#ffd700', '#ff6b6b'];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        heartsContainer.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 5000);
    }, 500);
}

// Confetti effect
function createConfetti() {
    const colors = ['#ff69b4', '#00bfff', '#32cd32', '#ffd700', '#ff6347'];
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '9999';
    document.body.appendChild(confettiContainer);

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = Math.random();
        confetti.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
        
        confettiContainer.appendChild(confetti);

        // Animate confetti
        const fallDuration = Math.random() * 3 + 2;
        confetti.animate([
            { transform: 'translateY(-10px) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 10}px) rotate(360deg)`, opacity: 0 }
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

    // Remove container after all confetti is gone
    setTimeout(() => {
        if (confettiContainer.parentNode) {
            confettiContainer.parentNode.removeChild(confettiContainer);
        }
    }, 6000);
}

// Surprise button click
function showSurprise() {
    createConfetti();
    
    // Play birthday sound effect (if available)
    const audio = new Audio();
    audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEbBTuY3u7RgSYEJIXQ8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEbBTuY3u7RgSYEJIXQ8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEbBTuY3u7RgSYEJIXQ8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEbBTuY3u7RgSYEJIXQ8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEbBTuY3u7RgSYEJIXQ8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEbBTuY3u7RgSYEJIXQ8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEbBTuY3u7RgSYEJIXQ8tiJNwgZaLvt';
    audio.play().catch(e => console.log('Audio play failed:', e));
    
    // Show special message
    const message = document.createElement('div');
    message.innerHTML = `
        <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); 
                    background: linear-gradient(135deg, #ff69b4, #ffd700); 
                    padding: 30px; border-radius: 20px; text-align: center; 
                    box-shadow: 0 20px 40px rgba(0,0,0,0.3); z-index: 10000;
                    font-family: 'Dancing Script', cursive;">
            <h2 style="color: white; font-size: 2.5rem; margin-bottom: 20px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
                🎉 Happy Birthday Beautiful! 🎉
            </h2>
            <p style="color: white; font-size: 1.3rem; margin-bottom: 20px;">
                You make every day brighter with your smile! ✨
            </p>
            <button onclick="this.parentNode.parentNode.remove()" 
                    style="background: #fff; border: none; padding: 10px 20px; 
                           border-radius: 25px; font-size: 1.1rem; cursor: pointer;
                           box-shadow: 0 5px 15px rgba(0,0,0,0.2);">
                Close 💖
            </button>
        </div>
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
                    background: rgba(0,0,0,0.5); z-index: 9999;" 
                    onclick="this.parentNode.remove()"></div>
    `;
    document.body.appendChild(message);
}

// Continue to next page
function continueJourney() {
    createConfetti();
    setTimeout(() => {
        goToPage('surprise-box.html');
    }, 1000);
}

// Particle effects
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.style.position = 'fixed';
    particleContainer.style.top = '0';
    particleContainer.style.left = '0';
    particleContainer.style.width = '100%';
    particleContainer.style.height = '100%';
    particleContainer.style.pointerEvents = 'none';
    particleContainer.style.zIndex = '1';
    document.body.appendChild(particleContainer);

    setInterval(() => {
        if (particleContainer.children.length < 20) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '3px';
            particle.style.height = '3px';
            particle.style.background = '#ffd700';
            particle.style.borderRadius = '50%';
            particle.style.boxShadow = '0 0 6px #ffd700';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.opacity = Math.random();
            
            particleContainer.appendChild(particle);

            // Animate particle
            particle.animate([
                { transform: 'scale(0) translateY(0px)', opacity: 1 },
                { transform: 'scale(1) translateY(-100px)', opacity: 0 }
            ], {
                duration: 3000,
                easing: 'ease-out'
            });

            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 3000);
        }
    }, 200);
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    createBalloons();
    createHeartsRain();
    createParticles();
    
    // Add sparkle effect to title
    const title = document.querySelector('.main-title');
    if (title) {
        title.addEventListener('mouseover', function() {
            this.style.textShadow = '0 0 20px #ffd700, 3px 3px 6px rgba(0,0,0,0.3)';
        });
        
        title.addEventListener('mouseout', function() {
            this.style.textShadow = '3px 3px 6px rgba(0,0,0,0.3)';
        });
    }
    
    // Add hover effects to poetry blocks
    const shayariBlocks = document.querySelectorAll('.shayari-block');
    shayariBlocks.forEach(block => {
        block.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
        });
        
        block.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 1s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animation
    document.querySelectorAll('.shayari-block, .love-message-block').forEach(el => {
        observer.observe(el);
    });
});

// Typing effect for messages
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Add click effects to buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('birthday-button') || e.target.classList.contains('continue-btn')) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = e.target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.pointerEvents = 'none';
        
        e.target.style.position = 'relative';
        e.target.style.overflow = 'hidden';
        e.target.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
