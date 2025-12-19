document.addEventListener('DOMContentLoaded', function () {
    const detailsButtons = document.querySelectorAll('.details-button');
  
    detailsButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        // Example navigation logic
        if (index === 0) {
          window.location.href = 'diabetics-lowblood-details.html';
        } else if (index === 1) {
          window.location.href = 'diabetics-highblood-details.html';
        
        }
      });
    });

      });