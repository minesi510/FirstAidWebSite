// Smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {
      e.preventDefault(); // Prevent default link behavior
  
      const targetElement = document.querySelector(this.getAttribute('href'));
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Specific alert for the start button
  document.getElementById("startButton").addEventListener("click", function (event) {
    window.location.href = "MainPage.html"; 
    event.preventDefault(); // Prevent default link behavior
    alert("ආරම්භ කිරීම සාර්ථකයි!"); // Show a message
  });

  document.getElementById("loginLink").addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default link behavior
  window.location.href = "LoginForm.html"; // Redirect to Login Page
    console.log("Login link clicked!"); // Logs to the console
  });

  document.getElementById("aboutLink").addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default link behavior (if needed)
    window.location.href = "AboutPage.html"; // Navigate to AboutPage.html
  });

  document.getElementById("guideLink").addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default link behavior (if needed)
    window.location.href = "GuidePage.html"; // Navigate to AboutPage.html
  });

  document.getElementById("resourceLink").addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default link behavior (if needed)
    window.location.href = "ResourcePage.html"; // Navigate to AboutPage.html
  });

  document.getElementById("contactLink").addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default link behavior (if needed)
    window.location.href = "ContactPage.html"; // Navigate to AboutPage.html
  });

  document.getElementById("cprMore").addEventListener("click", function(event) {
    event.preventDefault();
    window.location.href = "cpr-details.html"; // redirect to CPR guide page
  });
  
  document.getElementById("woundCareMore").addEventListener("click", function(event) {
    event.preventDefault();
    window.location.href = "woundcare-details.html"; // redirect to wound care guide page
  });
  
  document.getElementById("burnCareMore").addEventListener("click", function(event) {
    event.preventDefault();
    window.location.href = "burns-details.html"; // redirect to burn care guide page
  });


  let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Set cart count on load
document.getElementById('cartCount').textContent = cart.length;

// Add to cart logic
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', function () {
    const name = this.getAttribute('data-name');
    const price = parseFloat(this.getAttribute('data-price'));

    cart.push({ name, price });
    localStorage.setItem('cart', JSON.stringify(cart));

    document.getElementById('cartCount').textContent = cart.length;

    alert(`${name} (Rs.${price}) එකතු කරන ලදි ✅`);
  });
});


  
  
  