document.addEventListener('DOMContentLoaded', function () {
    const detailsButtons = document.querySelectorAll('.details-button');
  
    detailsButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        // Example navigation logic
        if (index === 0) {
          window.location.href = 'bite-bee-details.html';
        } else if (index === 1) {
          window.location.href = 'bite-boxjellyfish-details.html';
        } else if (index === 2) {
            window.location.href = 'bite-otherjellyfish-details.html';
        } else if (index === 3) {
            window.location.href = 'bite-snake-details.html';
        } else if (index === 4) {
            window.location.href = 'bite-spider-details.html';
        } else if (index === 5) {
            window.location.href = 'bite-blueringedoctopus-details.html';
        } else if (index === 6) {
            window.location.href = 'bite-conefish-details.html'; 
        } else if (index === 7) {
            window.location.href = 'bite-scorpions-details.html';
        } else if (index === 8) {
            window.location.href = 'bite-venomousefish-details.html';
        
        }
        
      });
    });

      });


    