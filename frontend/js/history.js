/* =========================================================
   CropCare AI – history.js
   1. Demo records (replace with MySQL data later)
   2. Search by disease or crop
   3. Filter by crop and severity
   4. Show the list, result count and empty state
   5. "View report" opens result.html

   NOTE: All records are DEMO data.
   ========================================================= */

(function () {
  'use strict';

  // ---------- Settings ----------
  // true  = show demo records
  // false = show the "no reports" message
  const SHOW_DEMO_DATA = true;

  // ---------- Demo records (replace with backend data later) ----------
  const DEMO_RECORDS = [
    { id: 1, crop: 'Wheat',     disease: 'Yellow / Stripe Rust', severity: 'Moderate', date: '12 Nov 2026' },
    { id: 2, crop: 'Sugarcane', disease: 'Red Rot',              severity: 'Severe',   date: '10 Nov 2026' },
    { id: 3, crop: 'Wheat',     disease: 'Healthy',              severity: 'Mild',     date: '05 Nov 2026' },
    { id: 4, crop: 'Sugarcane', disease: 'Mosaic',               severity: 'Mild',     date: '28 Oct 2026' },
    { id: 5, crop: 'Wheat',     disease: 'Powdery Mildew',       severity: 'Moderate', date: '20 Oct 2026' }
  ];

  // ---------- Element references ----------
  const historyList   = document.getElementById('historyList');
  const emptyState    = document.getElementById('emptyState');
  const emptyText     = document.getElementById('emptyText');
  const resultCount   = document.getElementById('resultCount');
  const demoTag       = document.getElementById('demoTag');

  const searchInput   = document.getElementById('searchInput');
  const cropFilter    = document.getElementById('cropFilter');
  const severityFilter= document.getElementById('severityFilter');
  const resetBtn      = document.getElementById('resetFilters');

  if (!historyList) return;   // safety check

  // ---------- Helper: create one record card ----------
  // Uses textContent, so no HTML injection is possible
  function createCard(record) {
    const li = document.createElement('li');
    li.className = 'history-card';

    // Top: icon + crop and disease
    const top = document.createElement('div');
    top.className = 'history-card-top';

    const icon = document.createElement('span');
    icon.className = 'history-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = record.crop === 'Wheat'
      ? '<i class="fa-solid fa-wheat-awn"></i>'
      : '<i class="fa-solid fa-leaf"></i>';

    const info = document.createElement('div');
    info.className = 'history-info';

    const title = document.createElement('strong');
    title.textContent = record.disease;

    const sub = document.createElement('span');
    sub.textContent = record.crop;

    info.appendChild(title);
    info.appendChild(sub);
    top.appendChild(icon);
    top.appendChild(info);

    // Bottom: severity, date and button
    const bottom = document.createElement('div');
    bottom.className = 'history-card-bottom';

    const meta = document.createElement('div');
    meta.className = 'history-meta';

    const badge = document.createElement('span');
    badge.className = 'badge-severity sev-' + record.severity.toLowerCase();
    badge.textContent = record.severity;

    const date = document.createElement('span');
    date.className = 'history-date';
    date.textContent = record.date;

    meta.appendChild(badge);
    meta.appendChild(date);

    const viewBtn = document.createElement('a');
    viewBtn.className = 'btn btn-outline';
    viewBtn.href = 'result.html?id=' + encodeURIComponent(record.id);
    viewBtn.setAttribute('aria-label', 'View report: ' + record.disease + ', ' + record.crop + ', ' + record.date);
    viewBtn.innerHTML = '<i class="fa-solid fa-eye" aria-hidden="true"></i> View report';

    bottom.appendChild(meta);
    bottom.appendChild(viewBtn);

    li.appendChild(top);
    li.appendChild(bottom);
    return li;
  }

  // ---------- Filter logic ----------
  function getFilteredRecords() {
    const query = searchInput.value.trim().toLowerCase();
    const crop = cropFilter.value;
    const severity = severityFilter.value;

    return DEMO_RECORDS.filter(function (record) {
      const matchesSearch =
        query === '' ||
        record.disease.toLowerCase().includes(query) ||
        record.crop.toLowerCase().includes(query);

      const matchesCrop = crop === 'all' || record.crop === crop;
      const matchesSeverity = severity === 'all' || record.severity === severity;

      return matchesSearch && matchesCrop && matchesSeverity;
    });
  }

  // ---------- Render ----------
  function render() {
    historyList.innerHTML = '';

    if (!SHOW_DEMO_DATA) {
      emptyState.hidden = false;
      emptyText.textContent = 'No reports yet. Start your first diagnosis to see it here.';
      resultCount.textContent = '';
      demoTag.hidden = true;
      return;
    }

    demoTag.hidden = false;
    const records = getFilteredRecords();

    if (records.length === 0) {
      emptyState.hidden = false;
      emptyText.textContent = 'No reports match your search or filters. Try a different option.';
      resultCount.textContent = 'Showing 0 reports';
      return;
    }

    emptyState.hidden = true;
    records.forEach(function (record) {
      historyList.appendChild(createCard(record));
    });

    resultCount.textContent = 'Showing ' + records.length + ' of ' + DEMO_RECORDS.length + ' reports';
  }

  // ---------- Events ----------
  searchInput.addEventListener('input', render);
  cropFilter.addEventListener('change', render);
  severityFilter.addEventListener('change', render);

  resetBtn.addEventListener('click', function () {
    searchInput.value = '';
    cropFilter.value = 'all';
    severityFilter.value = 'all';
    render();
    searchInput.focus();
  });

  // ---------- Start ----------
  render();

})();