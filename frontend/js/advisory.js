/* =========================================================
   CropCare AI – advisory.js
   1. Fill the header with the current disease (demo, matches result.js)
   2. Audio controls: play, pause, replay
   3. Print / save as PDF

   NOTE: No treatment, dose or brand is written here.
   The advisory content comes from the verified knowledge base later.
   ========================================================= */

(function () {
  'use strict';

  // ---------- Demo header data (match result.js for now) ----------
  const DEMO_HEADER = {
    disease: 'Yellow / Stripe Rust',
    crop: 'Wheat',
    severity: 'Moderate'
  };

  // Later, the backend will provide this path to the Urdu audio file.
  // Empty means "audio not ready".
  const AUDIO_SRC = '';

  // ---------- Element references ----------
  const audio       = document.getElementById('advisoryAudio');
  const playBtn     = document.getElementById('playBtn');
  const pauseBtn    = document.getElementById('pauseBtn');
  const replayBtn   = document.getElementById('replayBtn');
  const audioStatus = document.getElementById('audioStatus');
  const printBtn    = document.getElementById('printBtn');

  // ---------- 1. Header ----------
  function fillHeader() {
    document.getElementById('advisoryDisease').textContent = DEMO_HEADER.disease;
    document.getElementById('advisoryCrop').textContent = DEMO_HEADER.crop;
    document.getElementById('advisorySeverity').textContent = DEMO_HEADER.severity + ' severity';
  }

  // ---------- 2. Audio ----------
  function setStatus(text) {
    audioStatus.textContent = text;
  }

  function hasAudio() {
    return AUDIO_SRC !== '';
  }

  // Load the source only when there is one
  if (hasAudio()) {
    audio.src = AUDIO_SRC;
    setStatus('Ready to play.');
  } else {
    // Disable the buttons so nothing seems to work when it cannot
    [playBtn, pauseBtn, replayBtn].forEach(function (btn) {
      btn.disabled = true;
    });
    setStatus('Audio not available yet. It will be added after the Urdu advisory is verified.');
  }

  playBtn.addEventListener('click', function () {
    if (!hasAudio()) return;
    audio.play().catch(function () {
      setStatus('Audio could not start. Please tap play again.');
    });
  });

  pauseBtn.addEventListener('click', function () {
    if (!hasAudio()) return;
    audio.pause();
  });

  replayBtn.addEventListener('click', function () {
    if (!hasAudio()) return;
    audio.currentTime = 0;
    audio.play().catch(function () {
      setStatus('Audio could not start. Please tap play again.');
    });
  });

  if (hasAudio()) {
    audio.addEventListener('playing', function () { setStatus('Playing...'); });
    audio.addEventListener('pause',   function () { setStatus('Paused.'); });
    audio.addEventListener('ended',   function () { setStatus('Finished. Tap replay to hear it again.'); });
    audio.addEventListener('error',   function () { setStatus('Audio file could not be loaded.'); });
  }

  // ---------- 3. Print / save as PDF ----------
  printBtn.addEventListener('click', function () {
    window.print();
  });

  // ---------- Start ----------
  fillHeader();

})();