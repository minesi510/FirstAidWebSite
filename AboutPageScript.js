// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();  // Prevent the default anchor link behavior
  
      // Get the target section based on the clicked link's href attribute
      const targetSection = document.querySelector(this.getAttribute('href'));
  
      // Scroll to the target section smoothly
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'  // Align to the top of the section
      });
    });
  });
  
  // Event listener for the "Start" button to navigate to another page (e.g., MainPage)
  document.getElementById("startButton")?.addEventListener("click", function (e) {
    e.preventDefault();  // Prevent default behavior
  
    // Redirect to the desired page (e.g., MainPage.html)
    window.location.href = "MainPage.html";
  });
  
  // Optional: You can also add event listeners to any other buttons or links if needed
  