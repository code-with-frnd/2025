// Memory Lane page interactions

const letterMessages = {
    1: "Dear Amazing Friend,\n\nI wanted to take a moment to tell you how grateful I am to have you in my life. Your friendship means the world to me, and your kindness always brightens my day.\n\nWith appreciation,\nYour Lucky Friend 💕",
    
    2: "To My Wonderful Friend,\n\nIn this busy world, having someone like you to talk to, laugh with, and share moments with is truly special. Your friendship is one of my greatest treasures.\n\nWith warm thoughts,\nSomeone Who Values You ❤️",
    
    3: "Hey Special Person,\n\nOn your birthday, I want you to know how much your friendship has meant to me. You bring so much joy and positivity into the lives of everyone around you.\n\nHappy Birthday,\nYour Grateful Friend 💖"
};

document.addEventListener('DOMContentLoaded', function() {
    // Animate timeline items on scroll
    animateOnScroll();
    
    // Add sparkle effects
    addSparkleEffects();
    
    // Create floating elements
    createFloatingElements();
    
    // Initialize timeline animations
    initializeTimeline();
});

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
        background: linear-gradient(45deg, #FFB6C1, #FF69B4);
        z-index: 10000;
        animation: pageTransition 1.5s ease-in-out;
    `;
    
    document.body.appendChild(transition);
    
    // Add hearts during transition
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createTransitionHeart();
        }, i * 100);
    }
    
    setTimeout(() => {
        document.body.removeChild(transition);
    }, 1500);
}

function createTransitionHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = ['💖', '💕', '💗', '💘'][Math.floor(Math.random() * 4)];
    heart.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        font-size: ${Math.random() * 30 + 20}px;
        z-index: 10001;
        pointer-events: none;
        animation: heartExplode 1.5s ease-out forwards;
    `;
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 1500);
}

function openLetter(letterNumber) {
    const modal = document.getElementById('letterModal');
    const letterText = document.getElementById('letterText');
    
    letterText.textContent = letterMessages[letterNumber];
    modal.style.display = 'block';
    
    // Add sparkle effect to modal
    setTimeout(() => {
        addModalSparkles();
    }, 300);
}

function closeLetter() {
    document.getElementById('letterModal').style.display = 'none';
}

function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'timelineItemAppear 1s ease-out forwards';
            }
        });
    }, { threshold: 0.2 });
    
    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
}

function addSparkleEffects() {
    // Add sparkles on hover over timeline items
    document.querySelectorAll('.timeline-content').forEach(content => {
        content.addEventListener('mouseenter', function() {
            createSparkles(this);
        });
    });
}

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: fixed;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                font-size: ${Math.random() * 15 + 10}px;
                pointer-events: none;
                z-index: 1000;
                animation: sparkleEffect 1s ease-out forwards;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1000);
        }, i * 100);
    }
}

function addModalSparkles() {
    const modal = document.querySelector('.modal-content');
    const rect = modal.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = ['⭐', '🌟', '💫'][Math.floor(Math.random() * 3)];
            sparkle.style.cssText = `
                position: fixed;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                font-size: 20px;
                pointer-events: none;
                z-index: 1001;
                animation: modalSparkle 2s ease-out forwards;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 2000);
        }, i * 150);
    }
}

function createFloatingElements() {
    const elements = ['🌸', '🌺', '🌼', '🦋', '💐'];
    
    setInterval(() => {
        const element = document.createElement('div');
        element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
        element.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            bottom: -50px;
            font-size: ${Math.random() * 20 + 15}px;
            pointer-events: none;
            z-index: 5;
            animation: floatUp ${Math.random() * 8 + 12}s linear forwards;
        `;
        
        document.body.appendChild(element);
        
        setTimeout(() => {
            if (element.parentNode) {
                element.parentNode.removeChild(element);
            }
        }, 20000);
    }, 3000);
}

function initializeTimeline() {
    // Add entrance animations to timeline items
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            item.style.transition = 'all 1s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, (index + 1) * 500);
    });
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pageTransition {
        0% { clip-path: circle(0% at 50% 50%); }
        100% { clip-path: circle(150% at 50% 50%); }
    }
    
    @keyframes heartExplode {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        100% { transform: scale(2) rotate(360deg); opacity: 0; }
    }
    
    @keyframes sparkleEffect {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        100% { transform: scale(1.5) rotate(180deg); opacity: 0; }
    }
    
    @keyframes modalSparkle {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        50% { transform: scale(1) rotate(180deg); opacity: 1; }
        100% { transform: scale(0) rotate(360deg); opacity: 0; }
    }
    
    @keyframes floatUp {
        0% { transform: translateY(0) rotate(0deg); }
        100% { transform: translateY(-100vh) rotate(360deg); }
    }
    
    @keyframes timelineItemAppear {
        0% { opacity: 0; transform: translateX(-100px) scale(0.8); }
        100% { opacity: 1; transform: translateX(0) scale(1); }
    }
`;
document.head.appendChild(style);

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLetter();
    }
});
