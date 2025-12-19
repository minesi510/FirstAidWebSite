document.addEventListener('DOMContentLoaded', function () {
    const detailsButtons = document.querySelectorAll('.details-button');
  
    detailsButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        // Example navigation logic
        if (index === 0) {
          window.location.href = 'eyeinjury-embedded object-details.html';
        } else if (index === 1) {
          window.location.href = 'eyeinjury-penetrating-details.html';
        } else if (index === 2) {
            window.location.href = 'eyeinjury-wounds-details.html';
        } else if (index === 3) {
            window.location.href = 'eyeinjury-burns-details.html';
        } else if (index === 4) {
            window.location.href = 'eyeinjury-smoke-details.html';
        } else if (index === 5) {
            window.location.href = 'eyeinjury-extruded eyeball-details.html';
        }
        
      });
    });

      });
      

    