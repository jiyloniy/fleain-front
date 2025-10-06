// Flain - Enhanced Interactive Effects
class FlainExperience {
  constructor() {
    this.cursor = document.querySelector('.cursor-glow');
    this.particleField = document.querySelector('.particle-field');
    this.logoText = document.querySelector('.logo-text');
    this.ctaButton = document.querySelector('.cta-button');
    
    this.init();
  }

  init() {
    this.setupCursor();
    this.createParticles();
    this.setupLogoInteraction();
    this.setupSoundWaves();
    this.preloadAnimations();
  }

  // Custom cursor with glow effect
  setupCursor() {
    if (!this.cursor) return;

    document.addEventListener('mousemove', (e) => {
      requestAnimationFrame(() => {
        this.cursor.style.left = e.clientX + 'px';
        this.cursor.style.top = e.clientY + 'px';
      });
    });

    // Enhanced glow on interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .logo-text');
    
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        this.cursor.style.transform = 'translate(-50%, -50%) scale(2)';
        this.cursor.style.background = 'radial-gradient(circle, rgba(147, 51, 234, 0.6) 0%, transparent 70%)';
      });
      
      element.addEventListener('mouseleave', () => {
        this.cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        this.cursor.style.background = 'radial-gradient(circle, rgba(110, 231, 183, 0.4) 0%, transparent 70%)';
      });
    });
  }

  // Create floating particles
  createParticles() {
    if (!this.particleField) return;

    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // Random properties
      const size = Math.random() * 4 + 2;
      const left = Math.random() * 100;
      const duration = Math.random() * 8 + 12;
      const delay = Math.random() * 2;
      
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = left + '%';
      particle.style.animationDuration = duration + 's';
      particle.style.animationDelay = delay + 's';
      
      // Random color variation
      const colors = [
        'radial-gradient(circle, rgba(110, 231, 183, 0.6) 0%, transparent 70%)',
        'radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, transparent 70%)',
        'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%)'
      ];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      
      this.particleField.appendChild(particle);
      
      // Remove particle after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, (duration + delay) * 1000);
    };

    // Create initial particles
    for (let i = 0; i < 20; i++) {
      setTimeout(createParticle, Math.random() * 3000);
    }

    // Continuously create new particles
    setInterval(() => {
      if (document.visibilityState === 'visible') {
        createParticle();
      }
    }, 800);
  }

  // Logo hover interaction with neural pulse
  setupLogoInteraction() {
    if (!this.logoText) return;

    this.logoText.addEventListener('mouseenter', () => {
      // Create ripple effect
      const pulse = document.createElement('div');
      pulse.className = 'logo-pulse';
      this.logoText.appendChild(pulse);
      
      // Trigger neural network pulse
      const neuralLines = document.querySelectorAll('.neural-lines path');
      neuralLines.forEach((path, index) => {
        setTimeout(() => {
          path.style.animation = 'none';
          path.offsetHeight; // Trigger reflow
          path.style.animation = 'neuralFlow 2s ease-out';
        }, index * 200);
      });
      
      // Remove pulse after animation
      setTimeout(() => {
        if (pulse.parentNode) {
          pulse.parentNode.removeChild(pulse);
        }
      }, 600);
    });
  }

  // Enhanced sound wave visualization
  setupSoundWaves() {
    const waves = document.querySelectorAll('.wave');
    
    // Add more dynamic wave animation
    waves.forEach((wave, index) => {
      wave.addEventListener('animationiteration', () => {
        // Randomly vary wave height
        const randomHeight = Math.random() * 20 + 15;
        wave.style.height = randomHeight + 'px';
      });
    });
  }

  // Preload animations for smooth experience
  preloadAnimations() {
    // Force GPU acceleration for smooth animations
    const animatedElements = document.querySelectorAll(
      '.floating-icon, .particle, .neural-network, .wave, .logo-text'
    );
    
    animatedElements.forEach(element => {
      element.style.willChange = 'transform, opacity';
    });

    // Cleanup will-change after animations settle
    setTimeout(() => {
      animatedElements.forEach(element => {
        element.style.willChange = 'auto';
      });
    }, 5000);
  }
}

// Performance optimization: Only run if not reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
  if (!prefersReducedMotion) {
    new FlainExperience();
  }
  
  // Add keyboard accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-nav');
    }
  });
  
  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
  });
});

// Optimize performance on visibility change
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when tab is not visible
    document.body.style.animationPlayState = 'paused';
  } else {
    document.body.style.animationPlayState = 'running';
  }
});

// Handle orientation change
window.addEventListener('orientationchange', () => {
  setTimeout(() => {
    // Recalculate positions after orientation change
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
      particle.style.left = Math.random() * 100 + '%';
    });
  }, 100);
});
