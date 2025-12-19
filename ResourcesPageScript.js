document.addEventListener("DOMContentLoaded", () => {
    const learnMoreLinks = document.querySelectorAll(".learn-more");
  
    learnMoreLinks.forEach(link => {
      link.addEventListener("click", event => {
        event.preventDefault();
        alert("ඔබේ දුරකථන සම්බන්ධතා පිටුවට යාම සාර්ථකයි!");
        // Redirect to the clicked guide page
        window.location.href = event.target.href;
      });
    });
  });
  