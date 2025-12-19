document.addEventListener('DOMContentLoaded', function () {
    const detailsButtons = document.querySelectorAll('.details-button');
  
    detailsButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        // Example navigation logic
        if (index === 0) {
          window.location.href = 'cpr-adult-details.html';
        } else if (index === 1) {
          window.location.href = 'cpr-child-details.html';
        } else if (index === 2) {
          window.location.href = 'cpr-infant-details.html';
        }else if (index === 3)  {
            window.location.href = 'cpr-flowchart-details.html';
        }
      });
    });

      });
  