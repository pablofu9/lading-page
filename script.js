(function () {
  'use strict';

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  var navLinkItems = document.querySelectorAll('.nav-link');

  function setMenu(open) {
    navToggle.classList.toggle('active', open);
    navLinks.classList.toggle('active', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close drawing index' : 'Open drawing index');
  }

  navToggle.addEventListener('click', function () {
    setMenu(!navLinks.classList.contains('active'));
  });

  navLinkItems.forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  document.addEventListener('click', function (e) {
    if (navLinks.classList.contains('active') &&
      !navLinks.contains(e.target) &&
      !navToggle.contains(e.target)) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('active')) {
      setMenu(false);
      navToggle.focus();
    }
  });

  // Highlight the sheet currently in view in the drawing index.
  var sheets = document.querySelectorAll('main > section[id]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinkItems.forEach(function (link) {
          var on = link.getAttribute('href') === '#' + id;
          link.classList.toggle('active', on);
          if (on) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sheets.forEach(function (s) { observer.observe(s); });
  }

  // Fig. 1: each block explains itself in the caption on hover or focus.
  var figNote = document.getElementById('figNote');
  if (figNote) {
    var defaultNote = figNote.textContent;
    document.querySelectorAll('.fig-node').forEach(function (node) {
      function show() { figNote.textContent = node.getAttribute('data-note'); }
      function reset() { figNote.textContent = defaultNote; }
      node.addEventListener('mouseenter', show);
      node.addEventListener('focus', show);
      node.addEventListener('mouseleave', reset);
      node.addEventListener('blur', reset);
    });
  }

  // Contact: no backend, so compose the email in the visitor's mail app.
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    var hint = document.getElementById('formHint');
    var hintText = hint.textContent;
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var fields = ['name', 'subject', 'message'].map(function (id) {
        return document.getElementById(id);
      });
      var firstEmpty = null;
      fields.forEach(function (f) {
        var empty = !f.value.trim();
        f.setAttribute('aria-invalid', String(empty));
        if (empty && !firstEmpty) firstEmpty = f;
      });
      if (firstEmpty) {
        hint.textContent = 'Please fill in your name, a subject and a message.';
        hint.classList.add('is-error');
        firstEmpty.focus();
        return;
      }
      hint.textContent = hintText;
      hint.classList.remove('is-error');
      var body = fields[2].value.trim() + '\n\n— ' + fields[0].value.trim();
      window.location.href = 'mailto:pfuertesios@gmail.com' +
        '?subject=' + encodeURIComponent(fields[1].value.trim()) +
        '&body=' + encodeURIComponent(body);
    });
  }
})();
