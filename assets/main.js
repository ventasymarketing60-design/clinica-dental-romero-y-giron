/* Clínicas Dentales Integrales — UI interactions */
(function () {
  'use strict';

  var header = document.getElementById('site-header');
  var nav = document.getElementById('site-nav');
  var toggle = document.getElementById('menu-toggle');
  var toTop = document.getElementById('to-top');
  var year = document.getElementById('year');

  if (year) year.textContent = String(new Date().getFullYear());

  /* Header state + active nav link */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var sections = links.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  }).filter(Boolean);

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 620);

    var current = '';
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 160) current = '#' + section.id;
    });
    links.forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('href') === current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('nav-open');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.classList.toggle('nav-open', open);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* Scroll reveal */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Back to top */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Gallery lightbox */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lastTrigger = null;

  function openLightbox(trigger) {
    if (!lightbox || !lightboxImg) return;
    lastTrigger = trigger;
    lightboxImg.src = trigger.getAttribute('data-lightbox');
    lightboxImg.alt = trigger.querySelector('img') ? trigger.querySelector('img').alt : '';
    lightboxCaption.textContent = trigger.getAttribute('data-caption') || '';
    lightbox.hidden = false;
    requestAnimationFrame(function () { lightbox.classList.add('is-open'); });
    document.body.classList.add('lightbox-open');
    if (lightboxClose) lightboxClose.focus();
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
    setTimeout(function () {
      lightbox.hidden = true;
      lightboxImg.removeAttribute('src');
    }, 320);
    if (lastTrigger) lastTrigger.focus();
  }
  document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
    btn.addEventListener('click', function () { openLightbox(btn); });
  });
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  /* Contact form: prepares a WhatsApp message (no fake backend, no invented email) */
  var form = document.getElementById('cita-form');
  if (form) {
    var feedback = document.getElementById('form-feedback');
    var fields = {
      nombre: document.getElementById('nombre'),
      telefono: document.getElementById('telefono'),
      mensaje: document.getElementById('mensaje')
    };
    var errors = {
      nombre: document.getElementById('error-nombre'),
      telefono: document.getElementById('error-telefono'),
      mensaje: document.getElementById('error-mensaje')
    };

    function setError(key, text) {
      var input = fields[key];
      var msg = errors[key];
      if (!input || !msg) return;
      input.closest('.form-field').classList.toggle('is-invalid', Boolean(text));
      input.setAttribute('aria-invalid', text ? 'true' : 'false');
      msg.textContent = text || '';
    }

    Object.keys(fields).forEach(function (key) {
      fields[key].addEventListener('input', function () { setError(key, ''); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = fields.nombre.value.trim();
      var telefono = fields.telefono.value.trim();
      var motivo = document.getElementById('motivo').value;
      var mensaje = fields.mensaje.value.trim();
      var valid = true;

      if (nombre.length < 2) { setError('nombre', 'Indica tu nombre para poder atenderte.'); valid = false; }
      var digits = telefono.replace(/[^\d]/g, '');
      if (digits.length < 9 || digits.length > 15) { setError('telefono', 'Introduce un teléfono válido.'); valid = false; }
      if (mensaje.length > 600) { setError('mensaje', 'El mensaje es demasiado largo (máximo 600 caracteres).'); valid = false; }

      if (!valid) {
        feedback.textContent = '';
        var firstInvalid = form.querySelector('.is-invalid input, .is-invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var lines = [
        'Hola, soy ' + nombre + '.',
        'Teléfono de contacto: ' + telefono,
        'Motivo: ' + motivo
      ];
      if (mensaje) lines.push('Mensaje: ' + mensaje);

      var url = 'https://wa.me/34917665372?text=' + encodeURIComponent(lines.join('\n'));
      feedback.textContent = 'Se abre WhatsApp con tu mensaje preparado. Envíalo para que la clínica pueda responderte.';
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
