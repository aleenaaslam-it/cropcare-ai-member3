/* =========================================================
   CropCare AI – auth.js (login.html and register.html)
   LOGIN: calls POST /api/auth/login on the backend.
   REGISTER: demo only (API comes with MySQL).
   ========================================================= */

(function () {
  'use strict';

  const API_BASE_URL = 'http://127.0.0.1:8000';
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // ---------- Show / hide password ----------
  document.querySelectorAll('.toggle-password').forEach(function (button) {
    button.addEventListener('click', function () {
      const input = button.parentElement.querySelector('input');
      const icon = button.querySelector('i');
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(show));
      button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      icon.className = show ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    });
  });

  // ---------- Helpers ----------
  function isValidEmail(value) {
    return EMAIL_PATTERN.test(value.trim());
  }

  function isStrongEnough(value) {
    return value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value);
  }

  function showError(input, errorEl, message) {
    input.classList.add('is-invalid');
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }

  function clearError(input, errorEl) {
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }

  function watchField(input, errorEl) {
    input.addEventListener('input', function () {
      clearError(input, errorEl);
    });
  }

  function showFormMessage(type, text) {
    const box = document.getElementById('formMessage');
    if (!box) return;
    box.className = 'form-message visible ' + type;
    box.textContent = text;
  }

  function clearFormMessage() {
    const box = document.getElementById('formMessage');
    if (!box) return;
    box.className = 'form-message';
    box.textContent = '';
  }

  function setLoading(button, isLoading) {
    button.classList.toggle('is-loading', isLoading);
    button.disabled = isLoading;
    const text = button.querySelector('.btn-text');
    if (text) text.textContent = isLoading ? 'Please wait...' : button.dataset.originalText;
  }

  function focusFirstInvalid(form) {
    const first = form.querySelector('.is-invalid');
    if (first) first.focus();
  }

  // ---------- LOGIN ----------
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const loginBtn = document.getElementById('loginBtn');
    loginBtn.dataset.originalText = loginBtn.querySelector('.btn-text').textContent;

    watchField(emailInput, emailError);
    watchField(passwordInput, passwordError);

    loginForm.addEventListener('submit', async function (event) {
      event.preventDefault();
      clearFormMessage();

      let isValid = true;

      if (emailInput.value.trim() === '') {
        showError(emailInput, emailError, 'Please enter your email address.');
        isValid = false;
      } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, emailError, 'Please enter a valid email, like name@example.com.');
        isValid = false;
      }

      if (passwordInput.value === '') {
        showError(passwordInput, passwordError, 'Please enter your password.');
        isValid = false;
      }

      if (!isValid) {
        focusFirstInvalid(loginForm);
        return;
      }

      setLoading(loginBtn, true);

      try {
        const response = await fetch(API_BASE_URL + '/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: emailInput.value.trim(),
            password: passwordInput.value
          })
        });

        const data = await response.json().catch(function () { return {}; });

        if (!response.ok) {
          const message = typeof data.detail === 'string'
            ? data.detail
            : 'Login failed. Please check your details.';
          showFormMessage('error', message);
          return;
        }

        // Save the name so the dashboard can greet the user
        if (data.user_name) {
          localStorage.setItem('cropcareUserName', data.user_name);
        }
        window.location.href = 'dashboard.html';

      } catch (error) {
        showFormMessage('error', 'Could not reach the server. Make sure the backend is running.');
      } finally {
        setLoading(loginBtn, false);
      }
    });
  }

  // ---------- REGISTER (demo until MySQL is connected) ----------
  const registerForm = document.getElementById('registerForm');

  if (registerForm) {
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmInput = document.getElementById('confirmPassword');
    const nameError = document.getElementById('fullNameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmError = document.getElementById('confirmError');
    const registerBtn = document.getElementById('registerBtn');
    registerBtn.dataset.originalText = registerBtn.querySelector('.btn-text').textContent;

    watchField(nameInput, nameError);
    watchField(emailInput, emailError);
    watchField(passwordInput, passwordError);
    watchField(confirmInput, confirmError);

    registerForm.addEventListener('submit', function (event) {
      event.preventDefault();
      clearFormMessage();

      let isValid = true;

      const name = nameInput.value.trim();
      if (name === '') {
        showError(nameInput, nameError, 'Please enter your full name.');
        isValid = false;
      } else if (name.length < 3) {
        showError(nameInput, nameError, 'Name should be at least 3 characters.');
        isValid = false;
      }

      if (emailInput.value.trim() === '') {
        showError(emailInput, emailError, 'Please enter your email address.');
        isValid = false;
      } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, emailError, 'Please enter a valid email, like name@example.com.');
        isValid = false;
      }

      if (passwordInput.value === '') {
        showError(passwordInput, passwordError, 'Please create a password.');
        isValid = false;
      } else if (!isStrongEnough(passwordInput.value)) {
        showError(passwordInput, passwordError, 'Password must be 8+ characters with letters and numbers.');
        isValid = false;
      }

      if (confirmInput.value === '') {
        showError(confirmInput, confirmError, 'Please confirm your password.');
        isValid = false;
      } else if (confirmInput.value !== passwordInput.value) {
        showError(confirmInput, confirmError, 'Passwords do not match.');
        isValid = false;
      }

      if (!isValid) {
        focusFirstInvalid(registerForm);
        return;
      }

      setLoading(registerBtn, true);
      setTimeout(function () {
        setLoading(registerBtn, false);
        showFormMessage('error',
          'Registration is not connected to the database yet. Use the demo login: test@cropcare.com / Test1234');
      }, 1000);
    });
  }

})();