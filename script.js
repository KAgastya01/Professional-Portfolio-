// ============ DARK MODE TOGGLE ============
const darkModeBtn = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;
const icon = darkModeBtn.querySelector('.mode-icon');

// Check for saved preference or default to light mode
const isDarkMode = localStorage.getItem('darkMode') === 'true';
if (isDarkMode) {
  htmlElement.classList.add('dark-mode');
  icon.textContent = '☀️';
}

darkModeBtn.addEventListener('click', () => {
  htmlElement.classList.toggle('dark-mode');
  const isNowDark = htmlElement.classList.contains('dark-mode');
  localStorage.setItem('darkMode', isNowDark);
  icon.textContent = isNowDark ? '☀️' : '🌙';
});

// ============ INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ============
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe feature items
document.querySelectorAll('.feature-item').forEach(item => {
  item.style.opacity = '0';
  observer.observe(item);
});

// ============ PARALLAX EFFECT FOR HERO ============
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (hero) {
      hero.style.backgroundPosition = `center ${scrolled * 0.5}px`;
    }
  });
}

// ============ SMOOTH MOUSE FOLLOW EFFECT ON HERO ============
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
  document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.clientX) * 0.01;
    const y = (window.innerHeight / 2 - e.clientY) * 0.01;
    heroContent.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
  });

  document.addEventListener('mouseleave', () => {
    heroContent.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });
}

// ============ BUTTON INTERACTIONS ============
document.getElementById('viewPortfolio')?.addEventListener('click', function(e) {
  e.preventDefault();
  this.style.transform = 'scale(0.95)';
  setTimeout(() => {
    window.location.href = 'https://github.com/KAgastya01';
  }, 100);
});

// ============ TEXT ANIMATION ON LOAD ============
window.addEventListener('load', () => {
  const titleEl = document.querySelector('.hero-title');
  if (titleEl) {
    titleEl.classList.add('animate-fade');
  }
});

// ============ CURSOR GLOW EFFECT ============
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
document.body.appendChild(cursorGlow);

const style = document.createElement('style');
style.textContent = `
  .cursor-glow {
    position: fixed;
    width: 20px;
    height: 20px;
    background: radial-gradient(circle, rgba(88, 129, 87, 0.5) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    box-shadow: 0 0 15px rgba(88, 129, 87, 0.3);
    display: none;
  }

  .show-glow .cursor-glow {
    display: block;
  }
`;
document.head.appendChild(style);

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX - 10 + 'px';
  cursorGlow.style.top = e.clientY - 10 + 'px';
});

// Show cursor glow on hero section
const hero2 = document.querySelector('.hero');
if (hero2) {
  hero2.addEventListener('mouseenter', () => {
    document.body.classList.add('show-glow');
  });
  hero2.addEventListener('mouseleave', () => {
    document.body.classList.remove('show-glow');
  });
}

// ============ RIPPLE EFFECT ON BUTTONS ============
const buttons = document.querySelectorAll('.btn-cta, .btn-primary');
buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ripple.style.position = 'absolute';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.borderRadius = '50%';
    ripple.style.pointerEvents = 'none';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.animation = 'ripple-animation 0.6s ease-out';

    if (!this.style.position || this.style.position === 'static') {
      this.style.position = 'relative';
    }

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple-animation {
    to {
      width: 300px;
      height: 300px;
      opacity: 0;
      left: -140px;
      top: -140px;
    }
  }
`;
document.head.appendChild(rippleStyle);

// ============ SCROLL PROGRESS BAR ============
const progressBar = document.createElement('div');
progressBar.style.cssText = `
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, #588157, #D4A574);
  z-index: 9998;
  transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrolled + '%';
});
