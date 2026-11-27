/* =========================================================
   CropCare AI – main.js
   Responsibilities:
   1. Open / close the mobile navigation menu
   2. Close the menu on link click, outside click, or Escape key
   3. Highlight the nav link of the section currently on screen
   ========================================================= */

(function () {
  'use strict';

  // ---------- Element references ----------
  const menuToggle = document.getElementById('menuToggle');
  const navLinks   = document.getElementById('primaryNav');

  // If the page has no navbar, stop here (keeps code safe on other pages)
  if (!menuToggle || !navLinks) return;

  // ---------- Helper functions ----------
  function openMenu() {
    navLinks.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close navigation menu');
    menuToggle.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  }

  function isMenuOpen() {
    return navLinks.classList.contains('open');
  }

  // ---------- 1. Toggle button ----------
  menuToggle.addEventListener('click', function () {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // ---------- 2. Close when a link is tapped ----------
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // ---------- 2b. Close when clicking outside the menu ----------
  document.addEventListener('click', function (event) {
    const clickedInside = navLinks.contains(event.target) || menuToggle.contains(event.target);
    if (!clickedInside && isMenuOpen()) {
      closeMenu();
    }
  });

  // ---------- 2c. Close with the Escape key ----------
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      closeMenu();
      menuToggle.focus();   // return keyboard focus to the button
    }
  });

  // ---------- 3. Highlight the active section link ----------
  // IntersectionObserver tells us which section is visible on screen.
  const sectionIds = ['home', 'crops', 'how-it-works', 'features', 'about'];
  const sections = sectionIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        document.querySelectorAll('.nav-link').forEach(function (link) {
          const isActive = link.getAttribute('href') === '#' + id;
          link.classList.toggle('active', isActive);
          if (isActive) {
            link.setAttribute('aria-current', 'page');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, {
      rootMargin: '-40% 0px -55% 0px'   // a section counts as "active" near the middle of the screen
    });

    sections.forEach(function (section) { observer.observe(section); });
  }

})();