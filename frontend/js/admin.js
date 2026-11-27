/* =========================================================
   CropCare AI – admin.js
   1. Demo stats (replace with backend counts later)
   2. Demo knowledge documents
   3. Disease classes from the approved proposal
   4. Demo brand lookup entries (all pending, no real brand names)
   5. Demo feedback
   6. Render all tables and lists safely

   NOTE: All data here is DEMO data.
   No brand names are written until they are verified.
   ========================================================= */

(function () {
  'use strict';

  // ---------- 1. Demo stats ----------
  const DEMO_STATS = {
    users: 0,
    reports: 0,
    documents: 0,
    brands: 0,
    feedback: 0
  };

  // ---------- 2. Demo knowledge documents ----------
  const DEMO_DOCUMENTS = [
    { name: 'Wheat disease extension guide (draft)', source: 'Agriculture Dept. (pending)', crop: 'Wheat', status: 'draft' },
    { name: 'Sugarcane disease notes (draft)', source: 'Research paper (pending)', crop: 'Sugarcane', status: 'draft' }
  ];

  // ---------- 3. Disease classes from the approved proposal ----------
  const DISEASE_CLASSES = [
    { crop: 'Wheat', name: 'Yellow / Stripe Rust' },
    { crop: 'Wheat', name: 'Brown / Leaf Rust' },
    { crop: 'Wheat', name: 'Powdery Mildew' },
    { crop: 'Wheat', name: 'Healthy' },
    { crop: 'Sugarcane', name: 'Red Rot' },
    { crop: 'Sugarcane', name: 'Mosaic' },
    { crop: 'Sugarcane', name: 'Rust' },
    { crop: 'Sugarcane', name: 'Yellow Leaf Disease' },
    { crop: 'Sugarcane', name: 'Healthy' }
  ];

  // ---------- 4. Demo brand lookup (no real brand names yet) ----------
  const DEMO_BRANDS = [
    { generic: 'Example fungicide (generic name)', brand: 'Pending verification', status: 'pending' }
  ];

  // ---------- 5. Demo feedback ----------
  const DEMO_FEEDBACK = [
    { user: 'Demo user', date: '12 Nov 2026', text: 'Sample feedback: the result page is easy to understand.' }
  ];

  // ---------- Helpers ----------

  // Make a table cell with text (safe from HTML injection)
  function cell(text, className) {
    const td = document.createElement('td');
    td.textContent = text;
    if (className) td.className = className;
    return td;
  }

  // Make a status badge cell
  function statusCell(label, statusClass) {
    const td = document.createElement('td');
    const span = document.createElement('span');
    span.className = 'table-status ' + statusClass;
    span.textContent = label;
    td.appendChild(span);
    return td;
  }

  // Make a disabled action button (real actions come with the backend)
  function actionCell(labels) {
    const td = document.createElement('td');
    labels.forEach(function (label) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'table-action';
      btn.textContent = label;
      btn.disabled = true;
      btn.setAttribute('aria-label', label + ' (available after backend is connected)');
      td.appendChild(btn);
    });
    return td;
  }

  // ---------- 6. Render functions ----------

  function renderStats() {
    document.querySelectorAll('[data-stat]').forEach(function (el) {
      const key = el.getAttribute('data-stat');
      el.textContent = String(DEMO_STATS[key] ?? 0);
    });
  }

  function renderDocuments() {
    const body = document.getElementById('documentsBody');
    if (!body) return;
    body.innerHTML = '';

    DEMO_DOCUMENTS.forEach(function (doc) {
      const tr = document.createElement('tr');
      tr.appendChild(cell(doc.name));
      tr.appendChild(cell(doc.source));
      tr.appendChild(cell(doc.crop));
      tr.appendChild(statusCell(doc.status === 'draft' ? 'Draft' : 'Verified', 'status-' + doc.status));
      tr.appendChild(actionCell(['Edit', 'Remove']));
      body.appendChild(tr);
    });
  }

  function renderDiseases() {
    const body = document.getElementById('diseasesBody');
    if (!body) return;
    body.innerHTML = '';

    DISEASE_CLASSES.forEach(function (item) {
      const tr = document.createElement('tr');
      tr.appendChild(cell(item.crop));
      tr.appendChild(cell(item.name));
      tr.appendChild(statusCell('Pending', 'status-pending'));
      tr.appendChild(actionCell(['Edit info']));
      body.appendChild(tr);
    });
  }

  function renderBrands() {
    const body = document.getElementById('brandsBody');
    if (!body) return;
    body.innerHTML = '';

    DEMO_BRANDS.forEach(function (item) {
      const tr = document.createElement('tr');
      tr.appendChild(cell(item.generic));
      tr.appendChild(cell(item.brand));
      tr.appendChild(statusCell('Pending', 'status-pending'));
      tr.appendChild(actionCell(['Verify', 'Edit']));
      body.appendChild(tr);
    });
  }

  function renderFeedback() {
    const list = document.getElementById('feedbackList');
    if (!list) return;
    list.innerHTML = '';

    if (DEMO_FEEDBACK.length === 0) {
      const li = document.createElement('li');
      li.className = 'feedback-item';
      li.textContent = 'No feedback yet.';
      list.appendChild(li);
      return;
    }

    DEMO_FEEDBACK.forEach(function (item) {
      const li = document.createElement('li');
      li.className = 'feedback-item';

      const meta = document.createElement('div');
      meta.className = 'feedback-meta';

      const who = document.createElement('strong');
      who.textContent = item.user;

      const when = document.createElement('span');
      when.textContent = item.date;

      meta.appendChild(who);
      meta.appendChild(when);

      const text = document.createElement('p');
      text.className = 'feedback-text';
      text.textContent = item.text;

      li.appendChild(meta);
      li.appendChild(text);
      list.appendChild(li);
    });
  }

  // ---------- Start ----------
  renderStats();
  renderDocuments();
  renderDiseases();
  renderBrands();
  renderFeedback();

})();