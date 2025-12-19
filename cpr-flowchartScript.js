document.addEventListener('DOMContentLoaded', function () {
    const detailsButtons = document.querySelectorAll('.details-button');
  
    detailsButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        // Example navigation logic
        if (index === 0) {
          window.location.href = 'cpr-adult-flowchart.html';
        } else if (index === 1) {
          window.location.href = 'cpr-child-flowchart.html';
        } else if (index === 2) {
          window.location.href = 'cpr-infant-flowchart.html';
        }
      });
    });

  });
  