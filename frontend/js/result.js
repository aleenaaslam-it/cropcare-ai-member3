/* =========================================================
   CropCare AI – result.js
   1. Read result data (demo for now)
   2. Fill the page: image, crop, disease, confidence, area, severity
   3. Show the low-confidence warning when needed
   4. Show today's date

   NOTE: Every value here is DEMO data.
   When the FastAPI backend is ready, replace DEMO_RESULT with the real response.
   ========================================================= */

(function () {
  'use strict';

  // ---------- Demo result (replace with backend data later) ----------
  const DEMO_RESULT = {
    crop: 'Wheat',
    disease: 'Yellow / Stripe Rust',
    confidence: 62,          // percent (0 to 100)
    affectedArea: 18,        // percent of leaf area affected (0 to 100)
    severity: 'Moderate',    // Mild, Moderate or Severe
    imageUrl: null           // later: the uploaded image or saved file path
  };

  // Confidence below this value shows the warning
  const LOW_CONFIDENCE_LIMIT = 70;

  // ---------- Helper functions ----------

  // Keep a number between 0 and 100 (protects the progress bars)
  function clampPercent(value) {
    const number = Number(value);
    if (Number.isNaN(number)) return 0;
    return Math.min(100, Math.max(0, number));
  }

  // Set a progress bar's width and its ARIA value together
  function setMeter(fillId, meterId, textId, value) {
    const percent = clampPercent(value);
    document.getElementById(fillId).style.width = percent + '%';
    document.getElementById(meterId).setAttribute('aria-valuenow', String(percent));
    document.getElementById(textId).textContent = percent + '%';
  }

  // Map severity text to the CSS class name
  function severityClass(severity) {
    return 'sev-' + String(severity).toLowerCase();
  }

  // Show today's date in a readable format
  function formatToday() {
    return new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  // ---------- Fill the page ----------
  function renderResult(data) {
    // Crop and disease (textContent keeps the page safe from HTML injection)
    document.getElementById('cropName').textContent = data.crop;
    document.getElementById('diseaseName').textContent = data.disease;

    // Confidence and affected area bars
    setMeter('confidenceFill', 'confidenceMeter', 'confidenceText', data.confidence);
    setMeter('areaFill', 'areaMeter', 'areaText', data.affectedArea);

    // Severity pill
    const pill = document.getElementById('severityPill');
    pill.textContent = data.severity;
    pill.className = 'severity-pill ' + severityClass(data.severity);

    // Low-confidence warning
    const warning = document.getElementById('lowConfidenceWarning');
    if (clampPercent(data.confidence) < LOW_CONFIDENCE_LIMIT) {
      warning.hidden = false;
    }

    // Leaf image (only if we have a real image URL)
    if (data.imageUrl) {
      document.getElementById('leafImage').src = data.imageUrl;
    }

    // Date
    document.getElementById('resultDate').textContent = 'Date: ' + formatToday();
  }

  // ---------- Start ----------
  renderResult(DEMO_RESULT);

})();