// =============================================
// THARAKA GIHAN — Portfolio JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- SPA Navigation ---
  const pages   = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('.nav-links a');
  const toggle   = document.getElementById('nav-toggle');
  const navMenu  = document.getElementById('nav-menu');

  function showPage(id) {
    pages.forEach(p => p.classList.remove('active'));
    navLinks.forEach(a => a.classList.remove('active'));

    const target = document.getElementById(id);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navLinks.forEach(a => {
      if (a.dataset.page === id) a.classList.add('active');
    });

    // close mobile menu
    navMenu.classList.remove('open');
    history.pushState(null, '', '#' + id);
  }

  navLinks.forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      showPage(a.dataset.page);
    });
  });

  // Mobile hamburger
  toggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Handle hash on load
  const hash = location.hash.replace('#', '') || 'home';
  showPage(hash);

  // Handle any data-nav links inside pages
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      showPage(el.dataset.nav);
    });
  });


  // --- Contact Form ---
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      const name    = form.querySelector('#name').value.trim();
      const email   = form.querySelector('#email').value.trim();
      const subject = form.querySelector('#subject').value.trim();
      const message = form.querySelector('#message').value.trim();

      // Basic validation
      if (!name || !email || !subject || !message) {
        alert('Please fill in all fields before submitting.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Simulate send
      const submitBtn = form.querySelector('#submit-btn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      setTimeout(() => {
        form.style.display = 'none';
        success.style.display = 'block';
      }, 800);
    });
  }

  // Reset form
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = 'block';
      success.style.display = 'none';
      const submitBtn = form.querySelector('#submit-btn');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    });
  }

});
