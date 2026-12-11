// Mobile navigation and demo enquiry form.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuToggle.setAttribute('aria-label', open ? 'Open navigation menu' : 'Close navigation menu');
    navLinks.classList.toggle('is-open', !open);
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    navLinks.classList.remove('is-open');
  }));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 767) {
      menuToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('is-open');
    }
  });
}

const form = document.querySelector('#contact-form');
const note = document.querySelector('#form-note');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name').trim()}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}\nPhone: ${data.get('phone').trim() || 'Not provided'}\n\nProject details:\n${data.get('message').trim()}`
    );
    if (note) note.textContent = 'Opening your email app with the enquiry details. This demo form does not send data to a server.';
    window.location.href = `mailto:hello@nexadigital.example?subject=${subject}&body=${body}`;
  });
}
