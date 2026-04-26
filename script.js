// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== MOBILE NAV =====
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}
function closeNav() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== TESTIMONIAL SLIDER =====
let currentSlide = 0;
const track = document.getElementById('testimonialTrack');
const cards = track ? track.querySelectorAll('.testimonial-card') : [];
const dotsContainer = document.getElementById('sliderDots');

function buildDots() {
  if (!dotsContainer) return;
  cards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goToSlide(i);
    dotsContainer.appendChild(d);
  });
}
function updateDots() {
  if (!dotsContainer) return;
  dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}
function goToSlide(n) {
  currentSlide = (n + cards.length) % cards.length;
  if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;
  updateDots();
}
function changeSlide(dir) { goToSlide(currentSlide + dir); }
buildDots();
setInterval(() => changeSlide(1), 5000);

// ===== FAQ ACCORDION =====
function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ===== FORM SUBMIT =====
function submitForm(e) {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    msg.textContent = '✅ Thank you! We will call you back within 24 hours.';
    msg.style.display = 'block';
    btn.textContent = '🎓 Submit Inquiry — We\'ll Call Back Soon!';
    btn.disabled = false;
    e.target.reset();
  }, 1200);
}

// ===== SMOOTH COUNTER =====
function animateCounter(el, target, suffix) {
  let start = 0;
  const duration = 2000;
  const step = 16;
  const increment = target / (duration / step);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) { el.textContent = target + suffix; clearInterval(timer); return; }
    el.textContent = Math.floor(start) + suffix;
  }, step);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent.trim();
      if (text.includes('%')) animateCounter(el, parseInt(text), '%');
      else if (text.includes('+')) animateCounter(el, parseInt(text), '+');
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.result-num, .stat-item .num').forEach(el => {
  const t = el.textContent.trim();
  if (/\d/.test(t)) counterObserver.observe(el);
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop, h = sec.offsetHeight, id = sec.getAttribute('id');
    if (scrollY >= top && scrollY < top + h) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + id ? 'var(--gold-light)' : '';
      });
    }
  });
});
