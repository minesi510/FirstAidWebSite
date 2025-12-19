document.addEventListener('DOMContentLoaded', function () {
    const detailsButtons = document.querySelectorAll('.details-button');
  
    detailsButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        // Example navigation logic
        if (index === 0) {
          window.location.href = 'choking-halfblock-details.html';
        } else if (index === 1) {
          window.location.href = 'choking-fullblock-details.html';
        
        }
      });
    });

      });