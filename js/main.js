/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* ===== MOBILE MENU ===== */
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu   = document.getElementById('mobileMenu');
if (mobileToggle && mobileMenu) {
  mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const icon = mobileToggle.querySelector('i');
    if (mobileMenu.classList.contains('open')) {
      icon.className = 'bi bi-x-lg';
    } else {
      icon.className = 'bi bi-list';
    }
  });
}

/* ===== DESKTOP DROPDOWN ===== */
document.querySelectorAll('.nav-item-dropdown').forEach(item => {
  const dropdown = item.querySelector('.dropdown-menu-custom');
  if (!dropdown) return;
  item.addEventListener('mouseenter', () => dropdown.style.display = 'block');
  item.addEventListener('mouseleave', () => dropdown.style.display = 'none');
});

/* ===== HERO SLIDER ===== */
const heroSlides = document.querySelectorAll('.hero-slide');
const heroSlideBtns = document.querySelectorAll('.hero-slide-btn');
let currentHeroSlide = 0;
let heroTimer = null;

function goToHeroSlide(n) {
  heroSlides[currentHeroSlide].classList.remove('active');
  heroSlideBtns[currentHeroSlide]?.classList.remove('active');
  currentHeroSlide = (n + heroSlides.length) % heroSlides.length;
  heroSlides[currentHeroSlide].classList.add('active');
  heroSlideBtns[currentHeroSlide]?.classList.add('active');
  // Update text if dynamic
  updateHeroText(currentHeroSlide);
}

if (heroSlides.length) {
  heroSlides[0].classList.add('active');
  heroSlideBtns[0]?.classList.add('active');
  heroTimer = setInterval(() => goToHeroSlide(currentHeroSlide + 1), 5000);
  heroSlideBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      clearInterval(heroTimer);
      goToHeroSlide(i);
      heroTimer = setInterval(() => goToHeroSlide(currentHeroSlide + 1), 5000);
    });
  });
}

const heroTitles    = window.__heroTitles    || [];
const heroSubtitles = window.__heroSubtitles || [];

function updateHeroText(i) {
  const titleEl    = document.getElementById('heroTitle');
  const subtitleEl = document.getElementById('heroSubtitle');
  if (!titleEl || !heroTitles.length) return;
  titleEl.style.opacity    = '0';
  subtitleEl.style.opacity = '0';
  setTimeout(() => {
    titleEl.innerHTML    = heroTitles[i] || '';
    subtitleEl.textContent = heroSubtitles[i] || '';
    titleEl.style.opacity    = '1';
    subtitleEl.style.opacity = '1';
  }, 300);
}

/* ===== PROJECT SLIDER ===== */
const projectSlides = document.querySelectorAll('.project-slide');
const projectDots   = document.querySelectorAll('.slider-dot');
let currentProjectSlide = 0;
let projectTimer = null;

function goToProjectSlide(n) {
  projectSlides[currentProjectSlide]?.classList.remove('active');
  projectDots[currentProjectSlide]?.classList.remove('active');
  currentProjectSlide = (n + projectSlides.length) % projectSlides.length;
  projectSlides[currentProjectSlide]?.classList.add('active');
  projectDots[currentProjectSlide]?.classList.add('active');
}

if (projectSlides.length) {
  projectSlides[0].classList.add('active');
  projectDots[0]?.classList.add('active');
  projectTimer = setInterval(() => goToProjectSlide(currentProjectSlide + 1), 4000);

  document.getElementById('projectPrev')?.addEventListener('click', () => {
    clearInterval(projectTimer);
    goToProjectSlide(currentProjectSlide - 1);
    projectTimer = setInterval(() => goToProjectSlide(currentProjectSlide + 1), 4000);
  });
  document.getElementById('projectNext')?.addEventListener('click', () => {
    clearInterval(projectTimer);
    goToProjectSlide(currentProjectSlide + 1);
    projectTimer = setInterval(() => goToProjectSlide(currentProjectSlide + 1), 4000);
  });
  projectDots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(projectTimer);
      goToProjectSlide(i);
      projectTimer = setInterval(() => goToProjectSlide(currentProjectSlide + 1), 4000);
    });
  });
}

/* ===== ANIMATED COUNTERS ===== */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const suffix   = el.dataset.suffix || '';
  const duration = 2000;
  const steps    = 60;
  const increment = target / steps;
  let count = 0;
  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(count) + suffix;
  }, duration / steps);
}

/* ===== SCROLL REVEAL + COUNTER TRIGGER ===== */
const revealEls  = document.querySelectorAll('.reveal');
const counterEls = document.querySelectorAll('.counter');
const observed   = new Set();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !observed.has(entry.target)) {
      observed.add(entry.target);
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

revealEls.forEach(el => observer.observe(el));
counterEls.forEach(el => counterObserver.observe(el));

/* ===== PROJECT FILTER ===== */
const filterBtns  = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-grid-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectItems.forEach(item => {
      if (filter === 'All' || item.dataset.category === filter) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = contactForm.querySelector('[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'SENDING...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'SENT ✓';
      setTimeout(() => { btn.textContent = orig; btn.disabled = false; contactForm.reset(); }, 2000);
    }, 1000);
  });
}

/* ===== HERO TEXT TRANSITIONS ===== */
const heroTextEls = document.querySelectorAll('.hero-content *');
heroTextEls.forEach(el => {
  el.style.transition = 'opacity 0.35s ease';
});
