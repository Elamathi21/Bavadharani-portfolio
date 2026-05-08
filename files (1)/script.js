/* ============================================================
   BAVADHARANI P — Portfolio Script
   ============================================================ */

/* ── Hamburger menu ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── Smooth scroll for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── Active nav link on scroll ── */
const sections = document.querySelectorAll('section[id]');
function updateActiveNav() {
  const scrollY = window.pageYOffset;
  sections.forEach(sec => {
    const top    = sec.offsetTop - 120;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) link.classList.add('active');
      else link.classList.remove('active');
    }
  });
}

/* ── Navbar shadow on scroll ── */
const navbar = document.getElementById('navbar');
function handleNavScroll() {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}

/* ── Scroll-to-top visibility ── */
const scrollTopBtn = document.getElementById('scrollTop');
function handleScrollTop() {
  if (window.scrollY > 300) scrollTopBtn.classList.add('visible');
  else scrollTopBtn.classList.remove('visible');
}

window.addEventListener('scroll', () => {
  updateActiveNav();
  handleNavScroll();
  handleScrollTop();
});

/* ── Intersection Observer — fade-up & slide ── */
const revealEls = document.querySelectorAll('.fade-up, .slide-left, .slide-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.13 });

revealEls.forEach(el => revealObserver.observe(el));

/* ── Certifications Lightbox ── */
const lightbox       = document.getElementById('certLightbox');
const lbIcon         = document.getElementById('lightboxIcon');
const lbTitle        = document.getElementById('lightboxTitle');
const lbIssuer       = document.getElementById('lightboxIssuer');

function openCert(card) {
  const iconEl   = card.querySelector('.cert-icon');
  const titleEl  = card.querySelector('.cert-title');
  const issuerEl = card.querySelector('.cert-issuer');

  // Clone the icon div with its class and content
  lbIcon.innerHTML  = '';
  const cloned = iconEl.cloneNode(true);
  lbIcon.appendChild(cloned);

  lbTitle.textContent  = titleEl.textContent;
  lbIssuer.textContent = issuerEl.textContent;

  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

// Also close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

/* ── Stagger project cards on load ── */
window.addEventListener('load', () => {
  // Trigger any elements already in viewport
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('active');
    }
  });
});
/* ── Typed animation for hero title-accent ── */
const roles = ['Data Analyst', 'Power BI Developer', 'SQL Expert', 'Python Enthusiast'];
const titleAccent = document.querySelector('.title-accent');
if (titleAccent) {
  let ri = 0, ci = 0, del = false;
  function type() {
    const word = roles[ri];
    if (del) {
      titleAccent.textContent = word.slice(0, --ci);
    } else {
      titleAccent.textContent = word.slice(0, ++ci);
    }
    if (!del && ci === word.length) {
      del = true;
      setTimeout(type, 2000);
    } else if (del && ci === 0) {
      del = false;
      ri = (ri + 1) % roles.length;
      setTimeout(type, 400);
    } else {
      setTimeout(type, del ? 55 : 90);
    }
  }
  setTimeout(type, 1500);
}