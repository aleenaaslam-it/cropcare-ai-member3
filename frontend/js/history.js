/* =========================================================
   CropCare AI – history.js
   1. Demo records (replace with MySQL data later)
   2. Search by disease or crop
   3. Filter by crop and severity
   4. Show records in a table (tablet and laptop) and cards (phone)
   5. Show count and empty state
   6. "View report" opens result.html

   NOTE: All records are DEMO data. Nothing is saved here.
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
  const tableBody     = document.getElementById('historyTableBody');
  const cardList      = document.getElementById('historyList');
  const emptyState    = document.getElementById('emptyState');
  const emptyText     = document.getElementById('emptyText');
  const resultCount   = document.getElementById('resultCount');
  const demoTag       = document.getElementById('demoTag');

  const searchInput    = document.getElementById('searchInput');
  const cropFilter     = document.getElementById('cropFilter');
  const severityFilter = document.getElementById('severityFilter');
  const resetBtn       = document.getElementById('resetFilters');

  if (!tableBody || !cardList) return;   // safety check

  // ---------- Helpers ----------

  function cropIcon(crop) {
    return crop === 'Wheat' ? 'fa-wheat-awn' : 'fa-leaf';
  }

  function severityClass(severity) {
    return 'sev-' + String(severity).toLowerCase();
  }

  function viewUrl(record) {
    return 'result.html?id=' + encodeURIComponent(record.id);
  }

  // Table row (tablets and laptops)
  function createRow(record) {
    const tr = document.createElement('tr');

    const cropCell = document.createElement('td');
    const cropWrap = document.createElement('span');
    cropWrap.className = 'crop-thumb';
    cropWrap.setAttribute('aria-hidden', 'true');
    cropWrap.innerHTML = '<i class="fa-solid ' + cropIcon(record.crop) + '"></i>';
    cropCell.appendChild(cropWrap);
    cropCell.appendChild(document.createTextNode(' ' + record.crop));

    const diseaseCell = document.createElement('td');
    diseaseCell.textContent = record.disease;

    const severityCell = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = 'badge-severity ' + severityClass(record.severity);
    badge.textContent = record.severity;
    severityCell.appendChild(badge);

    const dateCell = document.createElement('td');
    dateCell.textContent = record.date;

    const actionCell = document.createElement('td');
    const link = document.createElement('a');
    link.className = 'view-link';
    link.href = viewUrl(record);
    link.setAttribute('aria-label', 'View report: ' + record.disease + ', ' + record.crop + ', ' + record.date);
    link.innerHTML = '<i class="fa-solid fa-eye" aria-hidden="true"></i> View';
    actionCell.appendChild(link);

    tr.appendChild(cropCell);
    tr.appendChild(diseaseCell);
    tr.appendChild(severityCell);
    tr.appendChild(dateCell);
    tr.appendChild(actionCell);
    return tr;
  }

  // Card (phones)
  function createCard(record) {
    const li = document.createElement('li');
    li.className = 'history-card';

    const top = document.createElement('div');
    top.className = 'history-card-top';

    const icon = document.createElement('span');
    icon.className = 'crop-thumb';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = '<i class="fa-solid ' + cropIcon(record.crop) + '"></i>';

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

    const bottom = document.createElement('div');
    bottom.className = 'history-card-bottom';

    const meta = document.createElement('div');
    meta.className = 'history-meta';

    const badge = document.createElement('span');
    badge.className = 'badge-severity ' + severityClass(record.severity);
    badge.textContent = record.severity;

    const date = document.createElement('span');
    date.className = 'history-date';
    date.textContent = record.date;

    meta.appendChild(badge);
    meta.appendChild(date);

    const link = document.createElement('a');
    link.className = 'view-link';
    link.href = viewUrl(record);
    link.setAttribute('aria-label', 'View report: ' + record.disease + ', ' + record.crop + ', ' + record.date);
    link.innerHTML = '<i class="fa-solid fa-eye" aria-hidden="true"></i> View report';

    bottom.appendChild(meta);
    bottom.appendChild(link);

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
    tableBody.innerHTML = '';
    cardList.innerHTML = '';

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
      tableBody.appendChild(createRow(record));
      cardList.appendChild(createCard(record));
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