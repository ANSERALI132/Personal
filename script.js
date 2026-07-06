// Navbar background on scroll (transparent over the dark hero, solid once past it)
const navbar = document.querySelector('.navbar');
const toggleNavbar = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', toggleNavbar);
toggleNavbar();

// Mobile nav toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll reveal
const revealEls = document.querySelectorAll('.section, .hero-content');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

// Contact form (front-end only demo)
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    note.textContent = 'Please fill in all fields.';
    return;
  }

  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:ansirali132@gmail.com?subject=${subject}&body=${body}`;

  note.textContent = 'Opening your email client...';
  form.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
