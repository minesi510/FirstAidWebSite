document.addEventListener('DOMContentLoaded', function () {
    const detailsButtons = document.querySelectorAll('.details-button');
  
    detailsButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        // Example navigation logic
        if (index === 0) {
          window.location.href = 'tickbites-general-details.html';
        } else if (index === 1) {
          window.location.href = 'tickbites-smalltick-details.html';
        } else if (index === 2) {
            window.location.href = 'tickbites-adulttick-details.html';
        } else if (index === 3) {
            window.location.href = 'tickbites-remotelocation-details.html';
        } else if (index === 4) {
            window.location.href = 'tickbites-anaphylaxis-details.html';
        } 
        
        
      });
    });

      });
      

    