// Home page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Add extra balloon animations
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach((balloon, index) => {
        // Add random movement to balloons
        setInterval(() => {
            const randomX = Math.random() * 10 - 5; // -5 to 5px
            balloon.style.transform = `translateX(${randomX}px)`;
        }, 2000 + index * 500);
    });

    // Animate the main title on load
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        setTimeout(() => {
            mainTitle.style.animation = 'titlePulse 2s ease-in-out infinite alternate';
        }, 500);
    }

    // Add hover effects to navigation cards
    const navCards = document.querySelectorAll('.nav-card');
    navCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.transition = 'all 0.3s ease';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.card-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Add click effect to action buttons
    const actionButtons = document.querySelectorAll('.action-buttons .btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            // Add ripple styles
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add confetti animation when hovering over the birthday card
    const birthdayCard = document.querySelector('.birthday-card');
    if (birthdayCard) {
        birthdayCard.addEventListener('mouseenter', function() {
            if (window.birthdayUtils) {
                setTimeout(() => {
                    window.birthdayUtils.createConfetti(document.body);
                }, 300);
            }
        });
    }

    // Animate elements when they come into view
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe navigation cards for staggered animation
    const cards = document.querySelectorAll('.nav-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Add typing effect to birthday message
    const messageElements = document.querySelectorAll('.birthday-message p');
    messageElements.forEach((element, index) => {
        const text = element.textContent;
        element.textContent = '';
        element.style.opacity = '1';
        
        setTimeout(() => {
            let i = 0;
            const typeWriter = setInterval(() => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(typeWriter);
                }
            }, 30);
        }, index * 2000 + 1000);
    });

    // Add special birthday counter (days until next birthday or since birthday)
    function addBirthdayCounter() {
        const birthdayContainer = document.querySelector('.birthday-message');
        if (birthdayContainer) {
            const counter = document.createElement('div');
            counter.className = 'birthday-counter';
            counter.style.cssText = `
                background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
                color: white;
                padding: 1rem;
                border-radius: 15px;
                margin-top: 1rem;
                text-align: center;
                font-weight: 600;
                animation: pulse 2s infinite;
            `;
            
            // You can customize this message
            counter.innerHTML = `
                <div style="font-size: 0.9rem; opacity: 0.9;">🎂 Special Day 🎂</div>
                <div style="font-size: 1.1rem; margin-top: 0.5rem;">Making Every Moment Count!</div>
            `;
            
            birthdayContainer.appendChild(counter);
        }
    }

    // Add the counter after a delay
    setTimeout(addBirthdayCounter, 3000);
});

// CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
`;
document.head.appendChild(style);
