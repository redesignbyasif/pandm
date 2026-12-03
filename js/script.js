/* ============================================================
   P&M Climate Services — Frontend Interactions
   Vanilla JS, no dependencies. GitHub Pages ready.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Sticky header state ---------- */
  var header = document.getElementById('siteHeader');
  var onScroll = function () {
    if (window.scrollY > 12) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');

  var closeNav = function () {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // Close mobile menu when a link is clicked
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeNav();
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeNav();
      toggle.focus();
    }
  });

  /* ---------- Smooth scroll with header offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var headerH = header.offsetHeight;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Active nav link on scroll ---------- */
  var sections = ['services', 'about', 'why', 'process', 'areas', 'faq'];
  var navLinks = {};
  nav.querySelectorAll('a').forEach(function (a) {
    navLinks[a.getAttribute('href').replace('#', '')] = a;
  });

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          Object.keys(navLinks).forEach(function (key) {
            navLinks[key].classList.remove('active');
          });
          var id = entry.target.id;
          if (navLinks[id]) navLinks[id].classList.add('active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Quote form: open email app with prefilled message ----------
     No backend in a static demo, so we never fake a success state.
     The submit builds a real mailto: link and hands the message to the
     visitor's own email client.                                    */
  var form = document.getElementById('quoteForm');
  var note = document.getElementById('formNote');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var data = new FormData(form);
    var name = (data.get('name') || '').toString().trim();
    var email = (data.get('email') || '').toString().trim();
    var phone = (data.get('phone') || '').toString().trim();
    var service = (data.get('service') || '').toString().trim();
    var message = (data.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      note.textContent = 'Please fill in your name, email address and a brief description of the job.';
      note.classList.add('error');
      return;
    }
    note.classList.remove('error');
    note.textContent = 'Opening your email app — your message is ready to send.';

    var subject = 'P&M Climate Services — quote request from ' + name;
    var body =
      'Hello P&M Climate Services,\n\n' +
      'I would like a quote for the following:\n\n' +
      'Service: ' + service + '\n' +
      'Name: ' + name + '\n' +
      (phone ? 'Phone: ' + phone + '\n' : '') +
      'Email: ' + email + '\n\n' +
      'Job details:\n' + message + '\n\n' +
      'Thank you.';

    window.location.href = 'mailto:?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
