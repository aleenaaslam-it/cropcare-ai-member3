/* =========================================================
   CropCare AI – result.js
   Shows the diagnosis saved by diagnosis.js (sessionStorage).
   1. Fill the prediction and severity values
   2. Show the severity banner and confidence message
   3. Show the uploaded photo
   4. Show a friendly message when there is no result
   ========================================================= */

(function () {
  'use strict';

  const LOW_CONFIDENCE_LIMIT = 70;

  // ---------- Helpers ----------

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

  // Message under the severity pill
  function showSeverityBanner(severity) {
    const banner = document.getElementById('severityBanner');
    const text = document.getElementById('severityBannerText');
    if (!banner || !text || !severity) return;

    const level = String(severity).toLowerCase();
    banner.className = 'severity-banner sev-' + level;
    banner.hidden = false;

    if (level === 'severe') {
      text.textContent = 'Severe infection. Please contact a local agriculture expert quickly.';
    } else if (level === 'moderate') {
      text.textContent = 'Moderate infection. Follow the advisory and monitor the field.';
    } else {
      text.textContent = 'Mild infection. Monitor the crop and follow prevention tips.';
    }
  }

  // Confidence message (good or low)
  function showConfidenceNote(confidence) {
    const note = document.getElementById('confidenceNote');
    const text = document.getElementById('confidenceNoteText');
    if (!note || !text) return;

    const isLow = clampPercent(confidence) < LOW_CONFIDENCE_LIMIT;
    note.className = 'confidence-note' + (isLow ? ' is-low' : '');
    note.hidden = false;
    text.textContent = isLow
      ? 'Low confidence. Please consult a local agriculture expert before taking action.'
      : 'Confidence is good. You can view the AI advisory for treatment steps.';
  }

  // ---------- Fill the page ----------
  function renderResult(data) {
    const cropText = data.crop ? data.crop.charAt(0).toUpperCase() + data.crop.slice(1) : '--';
    document.getElementById('cropName').textContent = cropText;
    document.getElementById('diseaseName').textContent = data.disease || '--';

    setMeter('confidenceFill', 'confidenceMeter', 'confidenceText', data.confidence);
    setMeter('areaFill', 'areaMeter', 'areaText', data.affected_area);

    const pill = document.getElementById('severityPill');
    pill.textContent = data.severity || '--';
    pill.className = 'severity-pill sev-' + String(data.severity || '').toLowerCase();

    showSeverityBanner(data.severity);
    showConfidenceNote(data.confidence);

    // Old warning box (kept for safety)
    if (clampPercent(data.confidence) < LOW_CONFIDENCE_LIMIT) {
      document.getElementById('lowConfidenceWarning').hidden = false;
    }

    // Uploaded photo
    if (data.imageData) {
      const img = document.getElementById('leafImage');
      img.src = data.imageData;
      img.alt = 'Uploaded leaf photo';
    }

    // Demo banner stays visible while the AI is still a stub.
    // It is hidden only when the backend sends is_demo = false.
    if (data.is_demo === false) {
      const demoBanner = document.querySelector('.demo-banner');
      if (demoBanner) demoBanner.hidden = true;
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