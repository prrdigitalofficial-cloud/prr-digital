/* =========================================================
   PRR Digital — site script
   EDIT THESE SETTINGS
   ========================================================= */
const CONFIG = {
  // Where form enquiries are sent (opens the visitor's email app).
  email: 'prrdigital.official@gmail.com',
  // Your WhatsApp number in international format, digits only.
  // Example: '971501234567' or '919876543210'. Leave empty to hide WhatsApp buttons.
  whatsapp: ''
};

(function () {
  const header = document.querySelector('.header');
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.menu-toggle');

  /* Footer year */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Header background after scrolling past the top */
  const onScroll = () => header.classList.toggle('header--solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile menu */
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* WhatsApp links */
  if (CONFIG.whatsapp) {
    const href = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent('Hi PRR Digital, I would like a free marketing audit.');
    document.querySelectorAll('[data-whatsapp-link]').forEach((a) => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; });
    document.querySelectorAll('.js-whatsapp').forEach((el) => { el.hidden = false; });
  }

  /* Package buttons pre-select the plan in the form */
  const form = document.getElementById('contact-form');
  document.querySelectorAll('[data-plan]').forEach((btn) => {
    btn.addEventListener('click', () => { form.elements.plan.value = btn.dataset.plan; });
  });

  /* Contact form: validate, then open an email (or WhatsApp) with the details */
  const status = form.querySelector('.form__status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    ['name', 'business', 'email'].forEach((field) => {
      const input = form.elements[field];
      const ok = field === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()) : input.value.trim() !== '';
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok) valid = false;
    });
    if (!valid) {
      status.textContent = 'Please fill in your name, business name and a valid email.';
      status.className = 'form__status is-error';
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const body = [
      'Name: ' + d.name,
      'Business: ' + d.business,
      'Email: ' + d.email,
      'Phone / WhatsApp: ' + (d.phone || '-'),
      'Service: ' + d.service,
      'Package: ' + (d.plan || 'No preference'),
      '',
      'Goals:',
      d.message || '-'
    ].join('\n');
    const subject = 'Free audit request: ' + d.business;
    window.location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Thank you. Your email app should open with your details ready to send. We reply within one working day.';
    status.className = 'form__status is-success';
  });

  /* Gentle reveal on scroll */
  const targets = document.querySelectorAll('.section__head, .service, .split__media, .split__body, .step, .plan, .faq__list, .contact__intro, .form');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((t) => { t.classList.add('reveal'); io.observe(t); });
  }
})();
