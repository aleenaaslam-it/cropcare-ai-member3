/* =========================================================
   CropCare AI – result.js
   Shows the diagnosis saved by diagnosis.js (sessionStorage).
   ========================================================= */

(function () {
  'use strict';

  const LOW_CONFIDENCE_LIMIT = 70;

  function clampPercent(value) {
    const number = Number(value);
    if (Number.isNaN(number)) return 0;
    return Math.min(100, Math.max(0, number));
  }

  function setMeter(fillId, meterId, textId, value) {
    const percent = clampPercent(value);
    document.getElementById(fillId).style.width = percent + '%';
    document.getElementById(meterId).setAttribute('aria-valuenow', String(percent));
    document.getElementById(textId).textContent = percent + '%';
  }

  function loadSavedResult() {
    try {
      return JSON.parse(sessionStorage.getItem('cropcareResult'));
    } catch (error) {
      return null;
    }
  }

  function formatToday() {
    return new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function renderResult(data) {
    const cropText = data.crop ? data.crop.charAt(0).toUpperCase() + data.crop.slice(1) : '--';
    document.getElementById('cropName').textContent = cropText;
    document.getElementById('diseaseName').textContent = data.disease || '--';

    setMeter('confidenceFill', 'confidenceMeter', 'confidenceText', data.confidence);
    setMeter('areaFill', 'areaMeter', 'areaText', data.affected_area);

    const pill = document.getElementById('severityPill');
    pill.textContent = data.severity || '--';
    pill.className = 'severity-pill sev-' + String(data.severity || '').toLowerCase();

    if (clampPercent(data.confidence) < LOW_CONFIDENCE_LIMIT) {
      document.getElementById('lowConfidenceWarning').hidden = false;
    }

    // Show the uploaded photo
    if (data.imageData) {
      const img = document.getElementById('leafImage');
      img.src = data.imageData;
      img.alt = 'Uploaded leaf photo';
    }

    // Demo banner stays visible while the AI is still a stub
    if (data.is_demo === false) {
      const banner = document.querySelector('.demo-banner');
      if (banner) banner.hidden = true;
    }
  }

  function showNoResult() {
    const grid = document.querySelector('.result-grid');
    if (!grid) return;
    grid.innerHTML =
      '<section class="result-card" style="grid-column: 1 / -1;">' +
      '<h2 class="card-title">No result yet</h2>' +
      '<p>Please upload a leaf photo first, then press Analyze Image.</p>' +
      '<p><a href="diagnosis.html" class="btn btn-primary">Go to New Diagnosis</a></p>' +
      '</section>';
  }

  // ---------- Start ----------
  const result = loadSavedResult();
  if (result) {
    renderResult(result);
  } else {
    showNoResult();
  }
  document.getElementById('resultDate').textContent = 'Date: ' + formatToday();

})();