/* =========================================================
   CropCare AI – diagnosis.js
   1. Read ?crop= from the URL (from dashboard links)
   2. Choose a file (button or drag and drop)
   3. Validate type and size
   4. Show preview; change or remove the image
   5. Open the camera and take a photo
   6. Enable the Analyze button only when crop and image are ready
   7. Send the photo to the backend and open the result page
   ========================================================= */

(function () {
  'use strict';

  // ---------- Settings ----------
  const API_BASE_URL = 'http://127.0.0.1:8000';
  const MAX_FILE_SIZE_MB = 5;
  const ALLOWED_TYPES = ['image/jpeg', 'image/png'];

  // ---------- Element references ----------
  const cropRadios     = document.querySelectorAll('input[name="crop"]');
  const cropError      = document.getElementById('cropError');

  const uploadZone     = document.getElementById('uploadZone');
  const fileInput      = document.getElementById('fileInput');
  const fileError      = document.getElementById('fileError');

  const cameraBtn      = document.getElementById('cameraBtn');
  const cameraBox      = document.getElementById('cameraBox');
  const cameraVideo    = document.getElementById('cameraVideo');
  const captureBtn     = document.getElementById('captureBtn');
  const closeCameraBtn = document.getElementById('closeCameraBtn');

  const previewBox     = document.getElementById('previewBox');
  const previewImage   = document.getElementById('previewImage');
  const changeBtn      = document.getElementById('changeBtn');
  const removeBtn      = document.getElementById('removeBtn');

  const analyzeBtn     = document.getElementById('analyzeBtn');
  const diagMessage    = document.getElementById('diagMessage');

  // Holds the chosen image (File or Blob). null means no image yet.
  let selectedImage = null;
  // Holds the live camera stream so we can stop it later
  let cameraStream = null;
  // Holds the object URL for the preview so we can free memory
  let previewUrl = null;


  // ---------- Helpers ----------

  function showError(element, message) {
    element.textContent = message;
    element.classList.add('visible');
  }

  function clearError(element) {
    element.textContent = '';
    element.classList.remove('visible');
  }

  function showMessage(type, text) {
    diagMessage.className = 'form-message visible ' + type;
    diagMessage.textContent = text;
  }

  function clearMessage() {
    diagMessage.className = 'form-message';
    diagMessage.textContent = '';
  }

  function getSelectedCrop() {
    const checked = document.querySelector('input[name="crop"]:checked');
    return checked ? checked.value : null;
  }

  // Turn on the Analyze button only when both crop and image are ready
  function updateAnalyzeButton() {
    analyzeBtn.disabled = !(getSelectedCrop() && selectedImage);
  }


  // ---------- 1. Read crop from URL (?crop=wheat) ----------
  const params = new URLSearchParams(window.location.search);
  const cropFromUrl = params.get('crop');

  if (cropFromUrl === 'wheat' || cropFromUrl === 'sugarcane') {
    const match = document.querySelector('input[name="crop"][value="' + cropFromUrl + '"]');
    if (match) match.checked = true;
  }


  // ---------- 2. Crop selection ----------
  cropRadios.forEach(function (radio) {
    radio.addEventListener('change', function () {
      clearError(cropError);
      clearMessage();
      updateAnalyzeButton();
    });
  });


  // ---------- 3. Validate a file ----------
  function validateFile(file) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return 'Only JPG or PNG images are allowed.';
    }
    const maxBytes = MAX_FILE_SIZE_MB * 1024 * 1024;
    if (file.size > maxBytes) {
      return 'This image is larger than ' + MAX_FILE_SIZE_MB + ' MB. Please choose a smaller photo.';
    }
    return null;   // null means "no problem"
  }


  // ---------- 4. Show preview ----------
  function setImage(file) {
    // Free the previous preview URL, if any
    if (previewUrl) URL.revokeObjectURL(previewUrl);

    selectedImage = file;
    previewUrl = URL.createObjectURL(file);
    previewImage.src = previewUrl;

    uploadZone.hidden = true;
    previewBox.hidden = false;
    clearError(fileError);
    clearMessage();
    updateAnalyzeButton();
  }

  function removeImage() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    selectedImage = null;
    previewImage.removeAttribute('src');

    previewBox.hidden = true;
    uploadZone.hidden = false;
    fileInput.value = '';          // lets the same file be chosen again
    clearError(fileError);
    updateAnalyzeButton();
  }

  // ---------- 5. File input (Choose Image button) ----------
  fileInput.addEventListener('change', function () {
    const file = fileInput.files[0];
    if (!file) return;

    const problem = validateFile(file);
    if (problem) {
      showError(fileError, problem);
      fileInput.value = '';
      return;
    }
    setImage(file);
  });

  changeBtn.addEventListener('click', function () {
    fileInput.click();
  });

  removeBtn.addEventListener('click', removeImage);


  // ---------- 6. Drag and drop (laptops) ----------
  ['dragenter', 'dragover'].forEach(function (name) {
    uploadZone.addEventListener(name, function (event) {
      event.preventDefault();
      uploadZone.classList.add('is-dragover');
    });
  });

  ['dragleave', 'drop'].forEach(function (name) {
    uploadZone.addEventListener(name, function (event) {
      event.preventDefault();
      uploadZone.classList.remove('is-dragover');
    });
  });

  uploadZone.addEventListener('drop', function (event) {
    const file = event.dataTransfer.files[0];
    if (!file) return;

    const problem = validateFile(file);
    if (problem) {
      showError(fileError, problem);
      return;
    }
    setImage(file);
  });


  // ---------- 7. Camera ----------
  async function openCamera() {
    clearError(fileError);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showError(fileError, 'Your browser does not support camera access. Please choose an image instead.');
      return;
    }

    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }   // back camera on phones
      });
      cameraVideo.srcObject = cameraStream;
      cameraBox.hidden = false;
      uploadZone.hidden = true;
    } catch (error) {
      showError(fileError, 'Camera could not be opened. Please allow camera permission, or choose an image.');
    }
  }

  function closeCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach(function (track) { track.stop(); });
      cameraStream = null;
    }
    cameraVideo.srcObject = null;
    cameraBox.hidden = true;
    uploadZone.hidden = !!selectedImage;
  }

  function capturePhoto() {
    const width  = cameraVideo.videoWidth;
    const height = cameraVideo.videoHeight;
    if (!width || !height) {
      showError(fileError, 'Camera is not ready yet. Please wait a moment and try again.');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d').drawImage(cameraVideo, 0, 0, width, height);

    canvas.toBlob(function (blob) {
      if (!blob) {
        showError(fileError, 'Photo could not be captured. Please try again.');
        return;
      }
      const file = new File([blob], 'leaf-photo.jpg', { type: 'image/jpeg' });
      closeCamera();
      setImage(file);
    }, 'image/jpeg', 0.92);
  }

  cameraBtn.addEventListener('click', openCamera);
  captureBtn.addEventListener('click', capturePhoto);
  closeCameraBtn.addEventListener('click', closeCamera);

  // ---------- Small copy of the photo (for the result page) ----------
  // Resizes the photo so it fits in sessionStorage (about 5 MB limit).
  function makeSmallImageDataUrl(file) {
    return new Promise(function (resolve) {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = function () {
        const scale = Math.min(1, 800 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        resolve('');
      };
      img.src = url;
    });
  }
  // ---------- 8. Analyze: send the photo to the backend ----------
  analyzeBtn.addEventListener('click', async function () {
    clearMessage();

    const crop = getSelectedCrop();

    if (!crop) {
      showError(cropError, 'Please select a crop first.');
      document.querySelector('input[name="crop"]').focus();
      return;
    }
    if (!selectedImage) {
      showError(fileError, 'Please upload or capture a leaf photo first.');
      return;
    }

    // Loading state
    const btnText = analyzeBtn.querySelector('.btn-text');
    analyzeBtn.classList.add('is-loading');
    analyzeBtn.disabled = true;
    btnText.textContent = 'Analyzing...';

    try {
      // Same fields the backend expects: "crop" and "image"
      const formData = new FormData();
      formData.append('crop', crop);
      formData.append('image', selectedImage, selectedImage.name || 'leaf-photo.jpg');

      const response = await fetch(API_BASE_URL + '/api/diagnose', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorData = await response.json().catch(function () { return {}; });
        throw new Error(errorData.detail || 'Analysis failed. Please try again.');
      }

      const result = await response.json();

      // Save the result so the result page can show it
       result.imageData = await makeSmallImageDataUrl(selectedImage);
       result.imageData = await makeSmallImageDataUrl(selectedImage);
      result.imageData = await makeSmallImageDataUrl(selectedImage);
      sessionStorage.setItem('cropcareResult', JSON.stringify(result));

      // Go to the result page
      window.location.href = 'result.html';

    } catch (error) {
      showMessage('error', 'Could not get the analysis. Make sure the backend is running. ' + error.message);
    } finally {
      analyzeBtn.classList.remove('is-loading');
      analyzeBtn.disabled = false;
      btnText.textContent = 'Analyze Image';
    }
  });


  // ---------- Start ----------
  updateAnalyzeButton();

})();