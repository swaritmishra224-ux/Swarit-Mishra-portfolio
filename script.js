
    // Variables
    let isLoaded = false;
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Loading Screen
    window.addEventListener('load', () => {
      setTimeout(() => {
        document.getElementById('loader').style.opacity = '0';
        setTimeout(() => {
          document.getElementById('loader').style.display = 'none';
          isLoaded = true;
          initAnimations();
        }, 500);
      }, 3000);
    });

    // Scroll Progress
    function updateScrollProgress() {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      document.getElementById('scrollProgress').style.width = scrolled + '%';
    }

    // Navigation
    function toggleMenu() {
      const navMenu = document.getElementById('navMenu');
      const navToggle = document.getElementById('navToggle');
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
    }

    function closeMenu() {
      const navMenu = document.getElementById('navMenu');
      const navToggle = document.getElementById('navToggle');
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    }

    function scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Animate stats
          if (entry.target.classList.contains('about')) {
            animateStats();
          }
        }
      });
    }, observerOptions);

    // Observe sections
    sections.forEach(section => {
      observer.observe(section);
    });

    // Animate stats
    function animateStats() {
      const stats = document.querySelectorAll('.stat-number');
      stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateStat = () => {
          if (current < target) {
            current += increment;
            stat.textContent = Math.ceil(current);
            requestAnimationFrame(updateStat);
          } else {
            stat.textContent = target;
          }
        };
        updateStat();
      });
    }

    // Cursor Trail Effect
    function initCursorTrail() {
      const trail = document.getElementById('cursorTrail');
      let mouseX = 0, mouseY = 0;
      let trailX = 0, trailY = 0;

      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        trail.style.opacity = '0.5';
      });

      document.addEventListener('mouseleave', () => {
        trail.style.opacity = '0';
      });

      function animateTrail() {
        trailX += (mouseX - trailX) * 0.1;
        trailY += (mouseY - trailY) * 0.1;
        
        trail.style.left = trailX - 10 + 'px';
        trail.style.top = trailY - 10 + 'px';
        
        requestAnimationFrame(animateTrail);
      }
      animateTrail();
    }

    // Particle System
    function createParticles() {
      const particlesContainer = document.getElementById('particles');
      const particleCount = 50;

      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
      }
    }

    // Header scroll effect
    function handleHeaderScroll() {
      const header = document.getElementById('header');
      if (window.scrollY > 100) {
        header.style.background = 'rgba(10, 10, 10, 0.98)';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
      } else {
        header.style.background = 'rgba(10, 10, 10, 0.95)';
        header.style.boxShadow = 'none';
      }
    }

    // Smooth scroll for navigation links
    function initSmoothScroll() {
      navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = link.getAttribute('href');
          const targetSection = document.querySelector(targetId);
          if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            });
          }
          closeMenu();
        });
      });
    }

    // Project interaction
    function openProject(projectId) {
      // Add ripple effect
      const cards = document.querySelectorAll('.project-card');
      cards.forEach(card => {
        card.addEventListener('click', function(e) {
          const ripple = document.createElement('span');
          const rect = this.getBoundingClientRect();
          const size = Math.max(rect.width, rect.height);
          const x = e.clientX - rect.left - size / 2;
          const y = e.clientY - rect.top - size / 2;
          
          ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(59, 130, 246, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
            z-index: 10;
          `;
          
          this.appendChild(ripple);
          
          setTimeout(() => {
            ripple.remove();
          }, 600);
        });
      });

      // Mock project opening
      console.log('Opening project:', projectId);
    }

    // Form submission
    function submitForm(event) {
      event.preventDefault();
      const form = event.target;
      const formData = new FormData(form);
      
      // Mock form submission
      const submitBtn = form.querySelector('.form-submit');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = 'var(--success)';
        
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.background = 'var(--gradient-1)';
          form.reset();
        }, 2000);
      }, 1000);
    }

    // Initialize animations
    function initAnimations() {
      initCursorTrail();
      createParticles();
      initSmoothScroll();
      
      // Add CSS animation for ripple effect
      const style = document.createElement('style');
      style.textContent = `
        @keyframes ripple {
          to {
            transform: scale(2);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    // Event listeners
    window.addEventListener('scroll', () => {
      updateScrollProgress();
      handleHeaderScroll();
    });

    // Parallax effect for floating elements
    function initParallax() {
      const floatingElements = document.querySelectorAll('.floating-element');
      
      window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        floatingElements.forEach((element, index) => {
          const speed = (index + 1) * 0.2;
          element.style.transform = `translateY(${rate * speed}px)`;
        });
      });
    }

    // Advanced hover effects
    function initAdvancedHoverEffects() {
      const cards = document.querySelectorAll('.skill-card, .project-card, .contact-item');
      
      cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
          const rect = this.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          this.style.setProperty('--mouse-x', x + 'px');
          this.style.setProperty('--mouse-y', y + 'px');
        });
      });
    }

    // Initialize everything when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
      initParallax();
      initAdvancedHoverEffects();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });

    // Performance optimization
    function debounce(func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    }

    // Optimized scroll handler
    const optimizedScrollHandler = debounce(() => {
      updateScrollProgress();
      handleHeaderScroll();
    }, 10);

    window.addEventListener('scroll', optimizedScrollHandler);
