document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page refresh
    
    // Get form inputs
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    
    // Error message elements
    const usernameError = document.getElementById("username-error");
    const passwordError = document.getElementById("password-error");
    const statusMessage = document.getElementById("status-message");
    
    // Reset error messages
    usernameError.textContent = "";
    passwordError.textContent = "";
    statusMessage.textContent = "";
    
    let valid = true;
  
    // Validate username
    if (!username) {
      usernameError.textContent = "Username is required.";
      valid = false;
    }
    
    // Validate password
    if (!password) {
      passwordError.textContent = "Password is required.";
      valid = false;
    }
    
    // Check credentials if form is valid
    if (valid) {
      if (username === "admin" && password === "12345") {
        statusMessage.textContent = "Login successful!";
        statusMessage.style.color = "green";
      } else {
        statusMessage.textContent = "Invalid username or password.";
        statusMessage.style.color = "red";
      }
    }
  });
  