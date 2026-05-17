// Scroll animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Scroll reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.apology-section, .promise-section, .forgiveness-section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Parallax scrolling effect for crying animal
    const cryingAnimal = document.querySelector('.crying-animal');
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        
        if (cryingAnimal) {
            cryingAnimal.style.transform = `translateY(${parallax}px)`;
        }
    });

    // Dynamic tear animation based on scroll
    const tears = document.querySelectorAll('.tear');
    window.addEventListener('scroll', function() {
        const scrollProgress = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
        
        tears.forEach((tear, index) => {
            const delay = index * 0.2;
            const animationProgress = (scrollProgress + delay) % 1;
            tear.style.animationDelay = `${animationProgress * 2}s`;
        });
    });

    // Forgiveness button interaction
    const forgiveBtn = document.getElementById('forgiveBtn');
    const forgivenessMessage = document.getElementById('forgivenessMessage');

    if (forgiveBtn && forgivenessMessage) {
        forgiveBtn.addEventListener('click', function() {
            // Hide the button
            forgiveBtn.style.transform = 'scale(0)';
            forgiveBtn.style.opacity = '0';
            
            // Show forgiveness message after a short delay
            setTimeout(() => {
                forgivenessMessage.classList.remove('hidden');
                setTimeout(() => {
                    forgivenessMessage.classList.add('show');
                }, 100);
                
                // Create additional floating hearts
                createFloatingHearts();
                
                // Play a celebration animation
                celebrateForgiveness();
            }, 300);
        });
    }

    // Create floating hearts and flowers on forgiveness
    function createFloatingHearts() {
        const heartColors = ['#FF69B4', '#FF1493', '#C71585', '#DB7093', '#FFB6C1'];
        const flowerEmojis = ['flower', 'rose', 'blossom', 'tulip'];
        const actualEmojis = ['flower', 'rose', 'blossom', 'tulip'];
        
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const element = document.createElement('div');
                const isHeart = Math.random() > 0.3;
                
                if (isHeart) {
                    element.innerHTML = '❤️';
                    element.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
                } else {
                    const flowerTypes = ['🌸', '🌹', '🌺', '🌷'];
                    element.innerHTML = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
                    element.style.color = ['#FF69B4', '#FFB6C1', '#FFA07A', '#FF1493'][Math.floor(Math.random() * 4)];
                }
                
                element.style.position = 'fixed';
                element.style.left = Math.random() * 100 + '%';
                element.style.top = '100%';
                element.style.fontSize = (Math.random() * 25 + 20) + 'px';
                element.style.pointerEvents = 'none';
                element.style.zIndex = '9999';
                element.style.animation = `floatUp ${Math.random() * 3 + 4}s ease-out forwards`;
                
                document.body.appendChild(element);
                
                // Remove element after animation
                setTimeout(() => {
                    element.remove();
                }, 7000);
            }, i * 80);
        }
    }

    // Add float up animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Celebration effects
    function celebrateForgiveness() {
        // Create confetti effect
        createConfetti();
        
        // Make the animal happy
        makeAnimalHappy();
        
        // Add rainbow text effect to thank you message
        const thankYou = document.querySelector('.thank-you');
        if (thankYou) {
            thankYou.style.animation = 'rainbowText 2s ease-in-out infinite';
        }
    }

    // Create confetti with hearts and flowers
    function createConfetti() {
        const confettiEmojis = ['❤️', '🌸', '🌹', '🌺', '🌷'];
        const colors = ['#FF69B4', '#FF1493', '#FFD700', '#87CEEB', '#98FB98', '#DDA0DD'];
        
        for (let i = 0; i < 60; i++) {
            const confetti = document.createElement('div');
            confetti.innerHTML = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-30px';
            confetti.style.fontSize = (Math.random() * 20 + 15) + 'px';
            confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9998';
            confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s ease-out forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }
    }

    // Add confetti fall animation
    const confettiStyle = document.createElement('style');
    confettiStyle.textContent = `
        @keyframes confettiFall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        @keyframes rainbowText {
            0% { color: #FF0000; }
            16.66% { color: #FF7F00; }
            33.33% { color: #FFFF00; }
            50% { color: #00FF00; }
            66.66% { color: #0000FF; }
            83.33% { color: #4B0082; }
            100% { color: #9400D3; }
        }
    `;
    document.head.appendChild(confettiStyle);

    // Make the crying animal happy
    function makeAnimalHappy() {
        const mouth = document.querySelector('.mouth');
        const tears = document.querySelectorAll('.tear');
        
        if (mouth) {
            mouth.classList.remove('sad');
            mouth.classList.add('happy');
            
            // Add happy mouth styles
            const happyStyle = document.createElement('style');
            happyStyle.textContent = `
                .mouth.happy {
                    width: 40px;
                    height: 20px;
                    border: 3px solid #2C5282;
                    border-bottom: none;
                    border-radius: 40px 40px 0 0;
                    position: absolute;
                    bottom: 40px;
                    left: 50%;
                    transform: translateX(-50%);
                }
            `;
            document.head.appendChild(happyStyle);
        }
        
        // Hide tears
        tears.forEach(tear => {
            tear.style.opacity = '0';
            tear.style.animation = 'none';
        });
        
        // Make animal bounce more happily
        const animalContainer = document.querySelector('.animal-container');
        if (animalContainer) {
            animalContainer.style.animation = 'happyBounce 1s ease-in-out infinite';
        }
        
        // Add happy bounce animation
        const bounceStyle = document.createElement('style');
        bounceStyle.textContent = `
            @keyframes happyBounce {
                0%, 100% {
                    transform: translateY(0) scale(1);
                }
                50% {
                    transform: translateY(-30px) scale(1.1);
                }
            }
        `;
        document.head.appendChild(bounceStyle);
    }

    // Add hover sound effect (visual feedback since we can't play actual sounds)
    const interactiveElements = document.querySelectorAll('.message-card, .promise-card, .apology-text, .promise-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
            this.style.transform = 'scale(1.02)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add sparkle effect to title on hover
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        mainTitle.addEventListener('mouseenter', function() {
            createSparkles(this);
        });
    }

    function createSparkles(element) {
        const rect = element.getBoundingClientRect();
        const sparkles = ['❤️', '🌸', '🌹', '🌺'];
        const colors = ['#FF69B4', '#FFD700', '#FF1493', '#FFB6C1'];
        
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.position = 'fixed';
            sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
            sparkle.style.fontSize = (Math.random() * 15 + 10) + 'px';
            sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '9999';
            sparkle.style.animation = 'sparkleFade 1.5s ease-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1500);
        }
    }

    // Add sparkle fade animation
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleFade {
            0% {
                transform: scale(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(2) rotate(180deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(sparkleStyle);

    // Smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        });
    });

    // Add subtle floating animation to cards
    const cards = document.querySelectorAll('.message-card, .promise-card, .forgiveness-card');
    cards.forEach((card, index) => {
        card.style.animation = `gentleFloat ${3 + index * 0.5}s ease-in-out infinite alternate`;
    });

    // Add gentle float animation
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes gentleFloat {
            0% {
                transform: translateY(0px);
            }
            100% {
                transform: translateY(-10px);
            }
        }
    `;
    document.head.appendChild(floatStyle);
});
