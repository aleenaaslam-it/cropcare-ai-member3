/* =========================================================
   CropCare AI – dashboard.js
   1. Open / close the sidebar on mobile
   2. Show the user's name
   3. Show recent reports (demo data for now)
   ========================================================= */

(function () {
  'use strict';

  // ---------- Settings ----------
  // true  = show demo reports (for testing the layout)
  // false = show the "no reports yet" message
  const SHOW_DEMO_DATA = true;

  // ---------- 1. Sidebar (mobile) ----------
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('sidebarToggle');
  const overlay = document.getElementById('sidebarOverlay');

  function openSidebar() {
    sidebar.classList.add('open');
    overlay.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
  }

  function isSidebarOpen() {
    return sidebar.classList.contains('open');
  }

  if (sidebar && toggle && overlay) {
    toggle.addEventListener('click', function () {
      isSidebarOpen() ? closeSidebar() : openSidebar();
    });

    overlay.addEventListener('click', closeSidebar);

    // Close the sidebar when a link is tapped (mobile)
    sidebar.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeSidebar);
    });

    // Escape key closes the sidebar
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isSidebarOpen()) {
        closeSidebar();
        toggle.focus();
      }
    });
  }

  // ---------- 2. User name ----------
  const savedName = localStorage.getItem('cropcareUserName');
  const userNameEl = document.getElementById('userName');
  const welcomeNameEl = document.getElementById('welcomeName');

  if (savedName) {
    if (userNameEl) userNameEl.textContent = savedName;
    if (welcomeNameEl) welcomeNameEl.textContent = savedName;
  }

  // ---------- 3. Recent reports ----------
  const DEMO_REPORTS = [
    { crop: 'Wheat',     disease: 'Yellow / Stripe Rust', severity: 'Moderate', date: '12 Nov 2026' },
    { crop: 'Sugarcane', disease: 'Red Rot',              severity: 'Severe',   date: '10 Nov 2026' },
    { crop: 'Wheat',     disease: 'Healthy',              severity: 'Mild',     date: '05 Nov 2026' }
  ];

  const reportList = document.getElementById('reportList');
  const emptyState = document.getElementById('emptyState');
  const demoTag    = document.getElementById('demoTag');

  function createReportItem(report) {
    const li = document.createElement('li');
    li.className = 'report-item';

    const main = document.createElement('div');
    main.className = 'report-main';

    const title = document.createElement('strong');
    title.textContent = report.crop + ': ' + report.disease;

    const detail = document.createElement('span');
    detail.textContent = 'Predicted disease (not a guaranteed diagnosis)';

    main.appendChild(title);
    main.appendChild(detail);

    const meta = document.createElement('div');
    meta.className = 'report-meta';

    const badge = document.createElement('span');
    badge.className = 'badge-severity sev-' + report.severity.toLowerCase();
    badge.textContent = report.severity;

    const date = document.createElement('span');
    date.className = 'report-date';
    date.textContent = report.date;

    meta.appendChild(badge);
    meta.appendChild(date);

    li.appendChild(main);
    li.appendChild(meta);
    return li;
  }

  function renderReports() {
    // Only run on pages that have the reports list (the dashboard)
    if (!reportList || !emptyState) return;

    if (SHOW_DEMO_DATA && DEMO_REPORTS.length > 0) {
      DEMO_REPORTS.forEach(function (report) {
        reportList.appendChild(createReportItem(report));
      });
      if (demoTag) demoTag.hidden = false;
    } else {
      emptyState.hidden = false;
    }
  }

  renderReports();

})();