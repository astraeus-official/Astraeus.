// ==========================================
// ASTRAEUS WEBSITE - ENHANCED JAVASCRIPT
// ==========================================

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

const utils = {
    // Throttle function for performance optimization
    throttle: (func, delay) => {
        let lastCall = 0;
        return function(...args) {
            const now = new Date().getTime();
            if (now - lastCall < delay) return;
            lastCall = now;
            return func(...args);
        };
    },

    // Debounce function for delayed execution
    debounce: (func, delay) => {
        let timeout;
        return function(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), delay);
        };
    },

    // Random number generator
    random: (min, max) => Math.random() * (max - min) + min,

    // Element selector shorthand
    qs: (selector, parent = document) => parent.querySelector(selector),
    qsa: (selector, parent = document) => parent.querySelectorAll(selector)
};

// ==========================================
// MOBILE MENU HANDLER
// ==========================================

class MobileMenu {
    constructor() {
        this.menuBtn = utils.qs('#mobileMenuBtn');
        this.menu = utils.qs('#mobileMenu');
        this.spans = utils.qsa('#mobileMenuBtn span');
        this.links = utils.qsa('#mobileMenu a');
        this.isOpen = false;

        this.init();
    }

    init() {
        if (!this.menuBtn || !this.menu) return;

        this.menuBtn.addEventListener('click', () => this.toggle());
        
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                if (!link.classList.contains('btn-primary')) {
                    this.close();
                }
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.menu.contains(e.target) && !this.menuBtn.contains(e.target)) {
                this.close();
            }
        });
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }

    open() {
        this.menu.classList.add('active');
        this.isOpen = true;
        this.animateHamburger(true);
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.menu.classList.remove('active');
        this.isOpen = false;
        this.animateHamburger(false);
        document.body.style.overflow = '';
    }

    animateHamburger(toX) {
        if (toX) {
            this.spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            this.spans[1].style.opacity = '0';
            this.spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            this.spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        }
    }
}

// ==========================================
// SMOOTH SCROLL HANDLER
// ==========================================

class SmoothScroll {
    constructor() {
        this.offset = 80; // Navbar height
        this.init();
    }

    init() {
        utils.qsa('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href !== '#' && href.length > 1) {
                    e.preventDefault();
                    this.scrollTo(href);
                }
            });
        });
    }

    scrollTo(selector) {
        const target = utils.qs(selector);
        if (!target) return;

        const targetPosition = target.offsetTop - this.offset;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// ==========================================
// NAVBAR SCROLL EFFECTS
// ==========================================

class NavbarEffect {
    constructor() {
        this.navbar = utils.qs('.navbar');
        this.scrollThreshold = 100;
        this.lastScroll = 0;
        
        this.init();
    }

    init() {
        if (!this.navbar) return;

        window.addEventListener('scroll', utils.throttle(() => {
            this.handleScroll();
        }, 100));
    }

    handleScroll() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > this.scrollThreshold) {
            this.navbar.style.background = 'rgba(15, 17, 26, 0.98)';
            this.navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            this.navbar.style.background = 'rgba(15, 17, 26, 0.95)';
            this.navbar.style.boxShadow = 'none';
        }

        this.lastScroll = currentScroll;
    }
}

// ==========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ==========================================

class ScrollAnimations {
    constructor() {
        this.options = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                    // Don't unobserve to allow re-animation on scroll up
                }
            });
        }, this.options);

        // Observe all animated elements
        const elements = utils.qsa('.feature-card, .command-category, .roadmap-card, .permissions-card, .section, .section-header, .about-content, .cta-content, .footer-content');
        elements.forEach(el => observer.observe(el));
    }

    animateElement(element) {
        element.classList.add('fade-in');
    }
}

// ==========================================
// PARALLAX EFFECT
// ==========================================

class ParallaxEffect {
    constructor() {
        this.heroBackground = utils.qs('.hero-background');
        this.init();
    }

    init() {
        if (!this.heroBackground) return;

        window.addEventListener('scroll', utils.throttle(() => {
            this.update();
        }, 16)); // ~60fps
    }

    update() {
        const scrolled = window.pageYOffset;
        if (scrolled < window.innerHeight) {
            this.heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }
}

// ==========================================
// PARTICLE SYSTEM
// ==========================================

class ParticleSystem {
    constructor() {
        this.particles = [];
        this.maxParticles = 15;
        this.isActive = true;
        
        this.init();
    }

    init() {
        // Create particles at intervals
        setInterval(() => {
            if (this.isActive && this.particles.length < this.maxParticles) {
                this.createParticle();
            }
        }, 2000);

        // Pause particles when page is hidden
        document.addEventListener('visibilitychange', () => {
            this.isActive = !document.hidden;
        });
    }

    createParticle() {
        const particle = document.createElement('div');
        const size = utils.random(2, 4);
        
        Object.assign(particle.style, {
            position: 'fixed',
            width: `${size}px`,
            height: `${size}px`,
            background: `rgba(88, 101, 242, ${utils.random(0.3, 0.6)})`,
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: '1',
            left: `${utils.random(0, window.innerWidth)}px`,
            top: '-10px'
        });

        document.body.appendChild(particle);
        this.particles.push(particle);

        this.animateParticle(particle);
    }

    animateParticle(particle) {
        const duration = utils.random(3000, 6000);
        const drift = utils.random(-100, 100);
        
        const animation = particle.animate([
            { transform: 'translateY(0) translateX(0)', opacity: 0 },
            { transform: `translateY(${window.innerHeight / 2}px) translateX(${drift / 2}px)`, opacity: 0.5 },
            { transform: `translateY(${window.innerHeight}px) translateX(${drift}px)`, opacity: 0 }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        animation.onfinish = () => {
            particle.remove();
            this.particles = this.particles.filter(p => p !== particle);
        };
    }
}

// ==========================================
// TYPING EFFECT
// ==========================================

class TypingEffect {
    constructor(element, text, speed = 100) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
        
        if (this.element) {
            this.init();
        }
    }

    init() {
        this.element.textContent = '';
        this.element.style.opacity = '1';
        
        setTimeout(() => this.type(), 800);
    }

    type() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// ==========================================
// INTERACTIVE EFFECTS
// ==========================================

class InteractiveEffects {
    constructor() {
        this.init();
    }

    init() {
        this.setupCommandHover();
        this.setupButtonGlow();
        this.setupCardRipple();
        this.setupCardTilt();
        this.setupButtonTextGlow();
    }

    setupCommandHover() {
        const commands = utils.qsa('.command-item');
        commands.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'scale(1.05) rotate(2deg)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'scale(1) rotate(0deg)';
            });
        });
    }

    setupButtonTextGlow() {
        const buttons = utils.qsa('.btn-primary');
        
        buttons.forEach(button => {
            // Create glow trail effect
            button.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Create glowing particle at cursor position
                const glow = document.createElement('span');
                Object.assign(glow.style, {
                    position: 'absolute',
                    left: `${x}px`,
                    top: `${y}px`,
                    width: '40px',
                    height: '40px',
                    background: 'radial-gradient(circle, rgba(0, 217, 255, 0.8) 0%, rgba(88, 101, 242, 0.4) 40%, transparent 70%)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    transform: 'translate(-50%, -50%)',
                    zIndex: '0'
                });
                
                this.appendChild(glow);
                
                // Animate glow spreading out
                const animation = glow.animate([
                    { 
                        width: '20px', 
                        height: '20px', 
                        opacity: 0 
                    },
                    { 
                        width: '60px', 
                        height: '60px', 
                        opacity: 1 
                    },
                    { 
                        width: '100px', 
                        height: '100px', 
                        opacity: 0 
                    }
                ], {
                    duration: 800,
                    easing: 'ease-out'
                });

                animation.onfinish = () => glow.remove();
            });
        });
    }

    setupButtonGlow() {
        const buttons = utils.qsa('.btn-primary, .btn-secondary');
        
        buttons.forEach(button => {
            // Enhanced hover effect
            button.addEventListener('mouseenter', function() {
                this.style.boxShadow = '0 0 30px rgba(88, 101, 242, 0.6), 0 0 60px rgba(88, 101, 242, 0.3)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.boxShadow = '';
            });

            // Add satisfying click effect with sound simulation
            button.addEventListener('mousedown', function(e) {
                // Create multiple ripples for extra satisfaction
                for (let i = 0; i < 3; i++) {
                    setTimeout(() => {
                        createClickRipple(this, e, i);
                    }, i * 50);
                }
                
                // Haptic-like feedback through animation
                this.style.transform = 'scale(0.95)';
            });

            button.addEventListener('mouseup', function() {
                setTimeout(() => {
                    this.style.transform = '';
                }, 100);
            });
        });

        function createClickRipple(button, e, index) {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height) * (1 + index * 0.3);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            Object.assign(ripple.style, {
                width: `${size}px`,
                height: `${size}px`,
                left: `${x}px`,
                top: `${y}px`,
                position: 'absolute',
                borderRadius: '50%',
                background: `rgba(255, 255, 255, ${0.4 - index * 0.1})`,
                transform: 'scale(0)',
                pointerEvents: 'none',
                zIndex: '1'
            });
            
            button.style.position = 'relative';
            button.style.overflow = 'hidden';
            button.appendChild(ripple);
            
            const animation = ripple.animate([
                { transform: 'scale(0)', opacity: 1 },
                { transform: 'scale(1)', opacity: 0.5 },
                { transform: 'scale(1.5)', opacity: 0 }
            ], {
                duration: 800 + index * 100,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            });

            animation.onfinish = () => ripple.remove();
        }
    }

    setupCardRipple() {
        const cards = utils.qsa('.feature-card');
        cards.forEach(card => {
            card.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                Object.assign(ripple.style, {
                    width: `${size}px`,
                    height: `${size}px`,
                    left: `${x}px`,
                    top: `${y}px`,
                    position: 'absolute',
                    borderRadius: '50%',
                    background: 'rgba(88, 101, 242, 0.3)',
                    transform: 'scale(0)',
                    pointerEvents: 'none'
                });
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                const animation = ripple.animate([
                    { transform: 'scale(0)', opacity: 1 },
                    { transform: 'scale(2)', opacity: 0 }
                ], {
                    duration: 600,
                    easing: 'ease-out'
                });

                animation.onfinish = () => ripple.remove();
            });
        });
    }

    setupCardTilt() {
        const cards = utils.qsa('.feature-card, .roadmap-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    }
}

// ==========================================
// PERFORMANCE MONITOR
// ==========================================

class PerformanceMonitor {
    constructor() {
        this.isVisible = true;
        this.init();
    }

    init() {
        document.addEventListener('visibilitychange', () => {
            this.isVisible = !document.hidden;
            this.toggleAnimations();
        });
    }

    toggleAnimations() {
        const heavyElements = utils.qsa('.hero-background, .particle');
        
        heavyElements.forEach(el => {
            el.style.animationPlayState = this.isVisible ? 'running' : 'paused';
        });
    }
}

// ==========================================
// CONSOLE BRANDING
// ==========================================

class ConsoleBranding {
    constructor() {
        this.display();
    }

    display() {
        const styles = [
            'color: #5865F2; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(88, 101, 242, 0.5)',
            'color: #00D9FF; font-size: 16px; font-weight: bold;',
            'color: #B9BBBE; font-size: 12px;',
            'color: #43B581; font-size: 12px; font-weight: bold;'
        ];

        console.log('%c🔱 Astraeus Discord Bot', styles[0]);
        console.log('%cOne bot. Total control.', styles[1]);
        console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', styles[2]);
        console.log('%cInterested in the code? Feel free to explore!', styles[2]);
        console.log('%c✓ Built with modern JavaScript ES6+', styles[3]);
        console.log('%c✓ Optimized for performance', styles[3]);
        console.log('%c✓ Fully responsive design', styles[3]);
    }
}

// ==========================================
// SCROLL PROGRESS INDICATOR
// ==========================================

class ScrollProgress {
    constructor() {
        this.createIndicator();
        this.init();
    }

    createIndicator() {
        const indicator = document.createElement('div');
        Object.assign(indicator.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            height: '3px',
            background: 'linear-gradient(90deg, #5865F2, #00D9FF)',
            zIndex: '9999',
            width: '0%',
            transition: 'width 0.1s ease'
        });
        
        indicator.id = 'scroll-progress';
        document.body.appendChild(indicator);
        this.indicator = indicator;
    }

    init() {
        window.addEventListener('scroll', utils.throttle(() => {
            this.update();
        }, 50));
    }

    update() {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        this.indicator.style.width = scrolled + '%';
    }
}

// ==========================================
// LAZY LOADING IMAGES
// ==========================================

class LazyLoader {
    constructor() {
        this.init();
    }

    init() {
        const images = utils.qsa('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                });
            });

            images.forEach(img => observer.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }
    }
}

// ==========================================
// INITIALIZATION
// ==========================================

class AstraeusWebsite {
    constructor() {
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
        } else {
            this.initializeComponents();
        }
    }

    initializeComponents() {
        // Initialize all components
        new MobileMenu();
        new SmoothScroll();
        new NavbarEffect();
        new ScrollAnimations();
        new ParallaxEffect();
        new ParticleSystem();
        new InteractiveEffects();
        new PerformanceMonitor();
        new ConsoleBranding();
        new ScrollProgress();
        new LazyLoader();

        // Initialize typing effect for hero subtitle
        const subtitle = utils.qs('.hero-subtitle');
        if (subtitle) {
            const text = subtitle.textContent;
            new TypingEffect(subtitle, text, 100);
        }

        // Add loaded class to body for CSS transitions
        document.body.classList.add('loaded');
        
        console.log('%c✓ All components initialized successfully', 'color: #43B581; font-weight: bold;');
    }
}

// ==========================================
// START THE APPLICATION
// ==========================================

new AstraeusWebsite();