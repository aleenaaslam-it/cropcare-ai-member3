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

  // ---------- Header and advice ----------
  if (result) {
    const cropText = result.crop ? result.crop.charAt(0).toUpperCase() + result.crop.slice(1) : '--';
    document.getElementById('advisoryDisease').textContent = result.disease || '--';
    document.getElementById('advisoryCrop').textContent = cropText;
    document.getElementById('advisorySeverity').textContent = (result.severity || '--') + ' severity';

    const list = document.getElementById('treatmentList');
    list.innerHTML = '';
    const item = document.createElement('li');
    item.textContent = result.advice || 'No advice yet.';
    list.appendChild(item);
  }

  // ---------- Audio (not ready yet) ----------
  const playBtn = document.getElementById('playBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const replayBtn = document.getElementById('replayBtn');
  const audioStatus = document.getElementById('audioStatus');

  [playBtn, pauseBtn, replayBtn].forEach(function (btn) {
    btn.disabled = true;
  });
  audioStatus.textContent = 'Urdu audio will be added after the voice module is connected.';

  // ---------- Print / save as PDF ----------
  document.getElementById('printBtn').addEventListener('click', function () {
    window.print();
  });

})();