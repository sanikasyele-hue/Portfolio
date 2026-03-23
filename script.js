/* ══════════════════════════════════════
   SANIKA YELE PORTFOLIO — script.js
   ══════════════════════════════════════ */

// ── Custom Cursor ───────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let fx = 0, fy = 0, mx = 0, my = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// ── Nav scroll effect ───────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Typed text effect ───────────────────
const roles = [
  'IT Student & Developer',
  'Web Developer',
  'Data Science Enthusiast',
  'Open to Internships 🚀',
];
let ri = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  const current = roles[ri];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++ci);
    if (ci === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 75);
  } else {
    typedEl.textContent = current.slice(0, --ci);
    if (ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
    setTimeout(typeLoop, deleting ? 40 : 75);
  }
}
typeLoop();

// ── Intersection Observer — reveal ──────
const reveals = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObs.observe(el));

// ── Skill bars animate on scroll ────────
const skillCards = document.querySelectorAll('.skill-card');
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('animated');
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
skillCards.forEach(c => skillObs.observe(c));

// ── Netflix scroll buttons ───────────────
const scrollEl = document.getElementById('projects-scroll');
const btnLeft = document.getElementById('scroll-left');
const btnRight = document.getElementById('scroll-right');

btnRight.addEventListener('click', () => {
  scrollEl.scrollBy({ left: 440, behavior: 'smooth' });
});
btnLeft.addEventListener('click', () => {
  scrollEl.scrollBy({ left: -440, behavior: 'smooth' });
});

// drag-to-scroll
let isDown = false, startX, scrollLeftStart;
scrollEl.addEventListener('mousedown', e => {
  isDown = true;
  startX = e.pageX - scrollEl.offsetLeft;
  scrollLeftStart = scrollEl.scrollLeft;
});
scrollEl.addEventListener('mouseleave', () => isDown = false);
scrollEl.addEventListener('mouseup', () => isDown = false);
scrollEl.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - scrollEl.offsetLeft;
  const walk = (x - startX) * 1.5;
  scrollEl.scrollLeft = scrollLeftStart - walk;
});

// ── EmailJS Contact Form ─────────────────
emailjs.init('9_IIKBdReD0EGFGUC');

function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const name = form.querySelector('input[type="text"]').value;
  const email = form.querySelector('input[type="email"]').value;
  const message = form.querySelector('textarea').value;

  btn.textContent = 'Sending...';
  btn.disabled = true;

  emailjs.send('service_342jw3w', 'template_mr5s1hh', {
    from_name: name,
    from_email: email,
    message: message,
  })
    .then(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = 'var(--green)';
      btn.style.color = '#000';
      form.reset();
      setTimeout(() => {
        btn.textContent = 'Send Message ↗';
        btn.style.background = '';
        btn.style.color = '';
        btn.disabled = false;
      }, 4000);
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      btn.textContent = '✗ Failed — Try Again';
      btn.style.background = '#e74c3c';
      btn.disabled = false;
      setTimeout(() => {
        btn.textContent = 'Send Message ↗';
        btn.style.background = '';
      }, 3000);
    });
}

// ── Active nav link on scroll ────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--accent)'
      : '';
  });
});
