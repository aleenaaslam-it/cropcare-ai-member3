/* =========================================================
   CropCare AI – auth.js
   Works on both login.html and register.html.

   1. Show / hide password buttons
   2. Validation helpers (email, password, name)
   3. Login form validation
   4. Register form validation
   5. Simulated submit (NO backend yet, see note at bottom)
   ========================================================= */

(function () {
  'use strict';

  // ---------- 1. Show / hide password ----------
  // Works for any button that has class "toggle-password"
  document.querySelectorAll('.toggle-password').forEach(function (button) {
    button.addEventListener('click', function () {
      const input = button.parentElement.querySelector('input');
      const icon  = button.querySelector('i');
      const isHidden = input.type === 'password';

      input.type = isHidden ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(isHidden));
      button.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
      icon.className = isHidden ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    });
  });


  // ---------- 2. Validation helpers ----------

  // Simple email pattern: text@text.text (good enough for a frontend check)
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function isValidEmail(value) {
    return EMAIL_PATTERN.test(value.trim());
  }

  // At least 8 characters, with at least one letter and one number
  function isStrongEnough(value) {
    return value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value);
  }

  // Show an error message under a field and mark the input red
  function showError(input, errorElement, message) {
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
    errorElement.textContent = message;
    errorElement.classList.add('visible');
  }

  // Remove the error from a field
  function clearError(input, errorElement) {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    errorElement.textContent = '';
    errorElement.classList.remove('visible');
  }

  // Show a message box at the top of the form
  function showFormMessage(type, text) {
    const box = document.getElementById('formMessage');
    if (!box) return;
    box.className = 'form-message visible ' + type;   // type: "error" or "success"
    box.textContent = text;
  }

  function clearFormMessage() {
    const box = document.getElementById('formMessage');
    if (!box) return;
    box.className = 'form-message';
    box.textContent = '';
  }

  // Put the button in "loading" state while we pretend to send data
  function setLoading(button, isLoading) {
    button.classList.toggle('is-loading', isLoading);
    button.disabled = isLoading;
    const text = button.querySelector('.btn-text');
    if (text) {
      text.textContent = isLoading ? 'Please wait...' : button.dataset.originalText;
    }
  }


  // ---------- 3. Login form ----------
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    const emailInput    = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError    = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const loginBtn      = document.getElementById('loginBtn');

    loginBtn.dataset.originalText = loginBtn.querySelector('.btn-text').textContent;

    // Clear the error as soon as the user starts fixing the field
    emailInput.addEventListener('input', function () {
      clearError(emailInput, emailError);
    });
    passwordInput.addEventListener('input', function () {
      clearError(passwordInput, passwordError);
    });

    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();   // stop the page from reloading
      clearFormMessage();

      let isValid = true;

      // Email check
      if (emailInput.value.trim() === '') {
        showError(emailInput, emailError, 'Please enter your email address.');
        isValid = false;
      } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, emailError, 'Please enter a valid email, like name@example.com.');
        isValid = false;
      }

      // Password check
      if (passwordInput.value === '') {
        showError(passwordInput, passwordError, 'Please enter your password.');
        isValid = false;
      }

      if (!isValid) {
        // Move keyboard focus to the first field that has an error
        const firstInvalid = loginForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // All checks passed: simulate sending the request
      setLoading(loginBtn, true);

      setTimeout(function () {
        setLoading(loginBtn, false);
        showFormMessage('error',
          'Backend is not connected yet. Login will work after the FastAPI and MySQL integration.');
      }, 1200);
    });
  }


  // ---------- 4. Register form ----------
  const registerForm = document.getElementById('registerForm');

  if (registerForm) {
    const nameInput     = document.getElementById('fullName');
    const emailInput    = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmInput  = document.getElementById('confirmPassword');

    const nameError     = document.getElementById('fullNameError');
    const emailError    = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmError  = document.getElementById('confirmError');

    const registerBtn   = document.getElementById('registerBtn');
    registerBtn.dataset.originalText = registerBtn.querySelector('.btn-text').textContent;

    // Clear errors while the user types
    [
      [nameInput, nameError],
      [emailInput, emailError],
      [passwordInput, passwordError],
      [confirmInput, confirmError]
    ].forEach(function (pair) {
      pair[0].addEventListener('input', function () {
        clearError(pair[0], pair[1]);
      });
    });

    registerForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearFormMessage();

      let isValid = true;

      // Full name: at least 3 characters
      const name = nameInput.value.trim();
      if (name === '') {
        showError(nameInput, nameError, 'Please enter your full name.');
        isValid = false;
      } else if (name.length < 3) {
        showError(nameInput, nameError, 'Name should be at least 3 characters.');
        isValid = false;
      }

      // Email
      if (emailInput.value.trim() === '') {
        showError(emailInput, emailError, 'Please enter your email address.');
        isValid = false;
      } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, emailError, 'Please enter a valid email, like name@example.com.');
        isValid = false;
      }

      // Password strength
      if (passwordInput.value === '') {
        showError(passwordInput, passwordError, 'Please create a password.');
        isValid = false;
      } else if (!isStrongEnough(passwordInput.value)) {
        showError(passwordInput, passwordError, 'Password must be 8+ characters with letters and numbers.');
        isValid = false;
      }

      // Confirm password must match
      if (confirmInput.value === '') {
        showError(confirmInput, confirmError, 'Please confirm your password.');
        isValid = false;
      } else if (confirmInput.value !== passwordInput.value) {
        showError(confirmInput, confirmError, 'Passwords do not match.');
        isValid = false;
      }

      if (!isValid) {
        const firstInvalid = registerForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // All checks passed: simulate sending the request
      setLoading(registerBtn, true);

      setTimeout(function () {
        setLoading(registerBtn, false);
        showFormMessage('error',
          'Backend is not connected yet. Account creation will work after the FastAPI and MySQL integration.');
      }, 1200);
    });
  }

})();