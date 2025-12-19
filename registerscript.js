// Wait for the form to load
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('registerForm');

  form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting

    // Clear previous error messages
    clearErrors();

    // Get input values
    const name = document.getElementById('name').value.trim();
    const contactNumber = document.getElementById('contact_number').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    let hasError = false;

    // Validate Name
    if (name === '') {
      setError('name-error', 'Name is required.');
      hasError = true;
    }

    // Validate Contact Number
    if (contactNumber === '') {
      setError('contact_number-error', 'Contact number is required.');
      hasError = true;
    } else if (!/^\d{10}$/.test(contactNumber)) {
      setError('contact_number-error', 'Enter a valid 10-digit number.');
      hasError = true;
    }

    // Validate Email
    if (email === '') {
      setError('email-error', 'Email is required.');
      hasError = true;
    } else if (!validateEmail(email)) {
      setError('email-error', 'Enter a valid email address.');
      hasError = true;
    }

    // Validate Password
    if (password === '') {
      setError('password-error', 'Password is required.');
      hasError = true;
    } else if (password.length < 6) {
      setError('password-error', 'Password must be at least 6 characters.');
      hasError = true;
    }

    // Validate Confirm Password
    if (confirmPassword === '') {
      setError('confirm-password-error', 'Please confirm your password.');
      hasError = true;
    } else if (password !== confirmPassword) {
      setError('confirm-password-error', 'Passwords do not match.');
      hasError = true;
    }

    // If no errors, submit the form
    if (!hasError) {
      document.getElementById('status-message').textContent = 'Registration successful!';
      document.getElementById('status-message').style.color = 'green';

      form.submit(); // Allow the form to submit to PHP
    } else {
      document.getElementById('status-message').textContent = 'Please correct the errors above.';
      document.getElementById('status-message').style.color = 'red';
    }
  });

  // Helper function to display error messages
  function setError(id, message) {
    document.getElementById(id).textContent = message;
  }

  // Helper function to clear all error messages
  function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(function(error) {
      error.textContent = '';
    });
  }

  // Helper function to validate email pattern
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
});
