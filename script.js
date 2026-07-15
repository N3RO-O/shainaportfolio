// ==========================================================================
// Mobile nav toggle
// ==========================================================================
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.classList.toggle('is-open', isOpen);
  });

  siteNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('is-open');
    });
  });
}

// ==========================================================================
// Scroll progress bar
// ==========================================================================
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.prepend(scrollProgress);

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = progress + '%';
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

// ==========================================================================
// Header shadow on scroll
// ==========================================================================
const header = document.querySelector('.site-header');

function updateHeaderShadow() {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }
}

window.addEventListener('scroll', updateHeaderShadow, { passive: true });
updateHeaderShadow();

// ==========================================================================
// Scroll-reveal animation — multi-direction
// ==========================================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTypes = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale'];
let allRevealEls = [];

revealTypes.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => allRevealEls.push(el));
});

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  allRevealEls.forEach(el => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        if (delay > 0) {
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
        } else {
          entry.target.classList.add('is-visible');
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  allRevealEls.forEach(el => observer.observe(el));
}

// ==========================================================================
// Custom smooth scroll — buttery easing
// ==========================================================================
// Ease-in-out cubic bezier: smooth acceleration + deceleration
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollTo(targetY, duration = 900) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function scrollStep(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * easedProgress);

    if (progress < 1) {
      requestAnimationFrame(scrollStep);
    }
  }

  requestAnimationFrame(scrollStep);
}

// Attach smooth scroll to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    // Handle #top / back-to-top links — scroll to very top of page
    if (targetId === '#top') {
      e.preventDefault();
      smoothScrollTo(0, 900);
      return;
    }

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 10;
      smoothScrollTo(targetPosition, 900);
    }
  });
});

// ==========================================================================
// Hero stats counter animation
// ==========================================================================
function animateCounters() {
  document.querySelectorAll('.hero-stats dt').forEach(stat => {
    const text = stat.textContent.trim();
    const isNumeric = /^[\d,+.]+$/.test(text.replace(/,/g, ''));
    if (!isNumeric) return;

    const cleanText = text.replace(/[+,]/g, '');
    const targetValue = parseFloat(cleanText);
    if (isNaN(targetValue)) return;

    const suffix = text.includes('+') ? '+' : '';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * targetValue);

      if (targetValue >= 1000) {
        stat.textContent = current.toLocaleString() + suffix;
      } else {
        stat.textContent = current + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        stat.textContent = text;
      }
    }

    requestAnimationFrame(update);
  });
}

const heroSection = document.querySelector('.hero');
if (heroSection && !prefersReducedMotion) {
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        heroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  heroObserver.observe(heroSection);
}