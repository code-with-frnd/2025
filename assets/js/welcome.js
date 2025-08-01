// Welcome page animations and interactions
let isJourneyStarted = false;

document.addEventListener('DOMContentLoaded', function() {
    // Add magic sparkles on mouse move
    addMouseSparkles();
    
    // Auto-create floating elements
    createMagicalElements();
    
    // Add click effects
    addClickEffects();
});

function startJourney() {
    if (!isJourneyStarted) {
        isJourneyStarted = true;
        document.getElementById('journeyModal').style.display = 'block';
        createModalSparkles();
    }
}

function closeModal() {
    document.getElementById('journeyModal').style.display = 'none';
    isJourneyStarted = false;
}

function goToPage(page) {
    // Create a magical transition effect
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

function createModalSparkles() {
    const modal = document.querySelector('.modal-content');
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '⭐';
            sparkle.style.cssText = `
                position: absolute;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                font-size: 20px;
                animation: modalSparkle 2s ease-out forwards;
                pointer-events: none;
            `;
            
            modal.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 2000);
        }, i * 200);
    }
}

function addMouseSparkles() {
    document.addEventListener('mousemove', function(e) {
        if (Math.random() > 0.85) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = ['✨', '⭐', '🌟', '💫'][Math.floor(Math.random() * 4)];
            sparkle.style.cssText = `
                position: fixed;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                font-size: ${Math.random() * 15 + 10}px;
                pointer-events: none;
                z-index: 1000;
                animation: mouseSparkle 1.5s ease-out forwards;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 1500);
        }
    });
}

function createMagicalElements() {
    // Create additional floating elements
    setInterval(() => {
        createFloatingElement();
    }, 3000);
}

function createFloatingElement() {
    const elements = ['🦋', '🌸', '🌺', '🌼', '🌻'];
    const element = document.createElement('div');
    element.innerHTML = elements[Math.floor(Math.random() * elements.length)];
    element.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        bottom: -50px;
        font-size: ${Math.random() * 20 + 20}px;
        pointer-events: none;
        z-index: 5;
        animation: floatUp ${Math.random() * 10 + 15}s linear forwards;
    `;
    
    document.body.appendChild(element);
    
    setTimeout(() => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
    }, 25000);
}

function addClickEffects() {
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.preview-card') && !e.target.closest('.start-button') && !e.target.closest('.crystal-ball')) {
            createClickRipple(e.clientX, e.clientY);
        }
    });
}

function createClickRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255,255,255,0.5), transparent);
        transform: translate(-50%, -50%);
        animation: clickRipple 0.8s ease-out forwards;
        pointer-events: none;
        z-index: 1000;
    `;
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 800);
}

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
    
    @keyframes modalSparkle {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        50% { transform: scale(1.5) rotate(180deg); opacity: 1; }
        100% { transform: scale(0) rotate(360deg); opacity: 0; }
    }
    
    @keyframes mouseSparkle {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        100% { transform: scale(1.5) rotate(360deg); opacity: 0; }
    }
    
    @keyframes floatUp {
        0% { transform: translateY(0) rotate(0deg); }
        100% { transform: translateY(-100vh) rotate(360deg); }
    }
    
    @keyframes clickRipple {
        0% { width: 0; height: 0; opacity: 1; }
        100% { width: 200px; height: 200px; opacity: 0; }
    }
`;
document.head.appendChild(style);

// Close modal when clicking outside
document.getElementById('journeyModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !isJourneyStarted) {
        startJourney();
    } else if (e.key === 'Escape') {
        closeModal();
    }
});
