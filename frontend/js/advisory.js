/* =========================================================
   CropCare AI – advisory.js
   1. Show the advice from the backend (saved by diagnosis.js)
   2. Enable the Urdu audio player when the audio file exists
   3. Print / save as PDF
   ========================================================= */

(function () {
  'use strict';

  const API_BASE_URL = 'http://127.0.0.1:8000';

  let result = null;
  try {
    result = JSON.parse(sessionStorage.getItem('cropcareResult'));
  } catch (error) {
    result = null;
  }

  const audio = document.getElementById('advisoryAudio');
  const playBtn = document.getElementById('playBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const replayBtn = document.getElementById('replayBtn');
  const audioStatus = document.getElementById('audioStatus');

  // ---------- Header and advice ----------
  if (result) {
    const cropText = result.crop ? result.crop.charAt(0).toUpperCase() + result.crop.slice(1) : '--';
    document.getElementById('advisoryDisease').textContent = result.disease || '--';
    document.getElementById('advisoryCrop').textContent = cropText;
    document.getElementById('advisorySeverity').textContent = (result.severity || '--') + ' severity';

    const list = document.getElementById('treatmentList');
    if (list) {
      list.innerHTML = '';
      const item = document.createElement('li');
      item.className = 'advice-item';
      item.textContent = result.advice || 'No advice yet.';
      list.appendChild(item);
    }
  }

  // ---------- Urdu audio ----------
  const audioUrl = result && result.audio_file ? API_BASE_URL + result.audio_file : '';

  if (audioUrl) {
    audio.src = audioUrl;
    audioStatus.textContent = 'Urdu audio ready. Play dabayein.';
  } else {
    [playBtn, pauseBtn, replayBtn].forEach(function (btn) {
      btn.disabled = true;
    });
    audioStatus.textContent = 'Urdu audio abhi available nahi. Pehle diagnosis chalayein.';
  }

  playBtn.addEventListener('click', function () {
    if (!audioUrl) return;
    audio.play().catch(function () {
      audioStatus.textContent = 'Audio start nahi ho saka. Dobara play dabayein.';
    });
  });

  pauseBtn.addEventListener('click', function () {
    if (!audioUrl) return;
    audio.pause();
  });

  replayBtn.addEventListener('click', function () {
    if (!audioUrl) return;
    audio.currentTime = 0;
    audio.play().catch(function () {
      audioStatus.textContent = 'Audio start nahi ho saka. Dobara play dabayein.';
    });
  });

  if (audioUrl) {
    audio.addEventListener('playing', function () { audioStatus.textContent = 'Playing...'; });
    audio.addEventListener('pause', function () { audioStatus.textContent = 'Paused.'; });
    audio.addEventListener('ended', function () { audioStatus.textContent = 'Khatam. Replay dabayein to dobara sunein.'; });
    audio.addEventListener('error', function () { audioStatus.textContent = 'Audio file load nahi ho saki.'; });
  }

  // ---------- Print / save as PDF ----------
  document.getElementById('printBtn').addEventListener('click', function () {
    window.print();
  });

})();