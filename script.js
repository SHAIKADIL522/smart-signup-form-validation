// Track validity state
let emailValid = false;
let passwordValid = false;

// DOM references
const emailInput     = document.getElementById('email');
const passwordInput  = document.getElementById('password');
const emailError     = document.getElementById('email-error');
const passwordError  = document.getElementById('password-error');
const successMsg     = document.getElementById('success-msg');
const submitBtn      = document.getElementById('submit-btn');

// ─── Email onChange Validation ───────────────────────────────────────────────
function validateEmail() {
  const val = emailInput.value;
  const isValid = val.length > 3 && val.includes('@') && val.includes('.');

  if (isValid) {
    emailValid = true;
    emailError.classList.add('hidden');
    emailInput.classList.remove('invalid');
    emailInput.classList.add('valid');
  } else {
    emailValid = false;
    // Only show error if user has typed something
    if (val.length > 0) {
      emailError.classList.remove('hidden');
      emailInput.classList.remove('valid');
      emailInput.classList.add('invalid');
    } else {
      emailError.classList.add('hidden');
      emailInput.classList.remove('valid', 'invalid');
    }
  }

  updateSuccessMessage();
  updateSubmitButton();
}

// ─── Password onChange Validation ────────────────────────────────────────────
function validatePassword() {
  const val = passwordInput.value;
  const isValid = val.length > 8;

  if (isValid) {
    passwordValid = true;
    passwordError.classList.add('hidden');
    passwordInput.classList.remove('invalid');
    passwordInput.classList.add('valid');
  } else {
    passwordValid = false;
    if (val.length > 0) {
      passwordError.classList.remove('hidden');
      passwordInput.classList.remove('valid');
      passwordInput.classList.add('invalid');
    } else {
      passwordError.classList.add('hidden');
      passwordInput.classList.remove('valid', 'invalid');
    }
  }

  updateSuccessMessage();
  updateSubmitButton();
}

// ─── Show/hide green success message ─────────────────────────────────────────
function updateSuccessMessage() {
  if (emailValid && passwordValid) {
    successMsg.classList.remove('hidden');
  } else {
    successMsg.classList.add('hidden');
  }
}

// ─── Enable/disable submit button ────────────────────────────────────────────
function updateSubmitButton() {
  submitBtn.disabled = !(emailValid && passwordValid);
}

// ─── Submit Button Click Handler ─────────────────────────────────────────────
function handleSubmit() {
  const confirmed = confirm('Are you sure you want to submit?');

  if (confirmed) {
    alert('Successful signup!');
  } else {
    // Clear all inputs and reset UI
    emailInput.value    = '';
    passwordInput.value = '';

    emailValid    = false;
    passwordValid = false;

    emailError.classList.add('hidden');
    passwordError.classList.add('hidden');
    successMsg.classList.add('hidden');

    emailInput.classList.remove('valid', 'invalid');
    passwordInput.classList.remove('valid', 'invalid');

    submitBtn.disabled = true;
  }
}