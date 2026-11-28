/* =========================================================
   CropCare AI – advisory.js
   Shows the advice from the backend (saved by diagnosis.js).
   Audio stays disabled until the Urdu voice is connected.
   ========================================================= */

(function () {
  'use strict';

  let result = null;
  try {
    result = JSON.parse(sessionStorage.getItem('cropcareResult'));
  } catch (error) {
    result = null;
  }

  // ---------- Header ----------
  if (result) {
    const cropText = result.crop ? result.crop.charAt(0).toUpperCase() + result.crop.slice(1) : '--';
    document.getElementById('advisoryDisease').textContent = result.disease || '--';
    document.getElementById('advisoryCrop').textContent = cropText;
    document.getElementById('advisorySeverity').textContent = (result.severity || '--') + ' severity';

    // ---------- Advice from backend ----------
    const list = document.getElementById('treatmentList');
    if (list) {
      list.innerHTML = '';
      const item = document.createElement('li');
      item.className = 'advice-item';
      item.textContent = result.advice || 'No advice yet.';
      list.appendChild(item);
    }

    // Mark the other sections as "coming from the knowledge base"
    const demoNote = document.querySelector('.advisory-demo-note');
    if (demoNote && result.is_demo) {
      demoNote.hidden = false;
    }
  } else {
    const grid = document.querySelector('.dash-content');
    if (grid) {
      const box = document.createElement('section');
      box.className = 'result-card';
      box.innerHTML =
        '<h2 class="card-title">No advisory yet</h2>' +
        '<p>Please upload a leaf photo and press Analyze Image first.</p>' +
        '<p><a href="diagnosis.html" class="btn btn-primary">Go to New Diagnosis</a></p>';
      grid.prepend(box);
    }
  }

  // ---------- Audio (not ready yet) ----------
  const playBtn = document.getElementById('playBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const replayBtn = document.getElementById('replayBtn');
  const audioStatus = document.getElementById('audioStatus');

  [playBtn, pauseBtn, replayBtn].forEach(function (btn) {
    if (btn) btn.disabled = true;
  });
  if (audioStatus) {
    audioStatus.textContent = 'Urdu audio will be added after the voice module is connected.';
  }

  // ---------- Print / save as PDF ----------
  const printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

})();