

            document.addEventListener('DOMContentLoaded', function () {
                const buttons = document.querySelectorAll('.details-btn');
              
                buttons.forEach((button) => {
                  button.addEventListener('click', function () {
                    const page = button.getAttribute('data-page');
                    window.location.href = page; // Navigate to the specified page
                  });
                });
              });

             


              
  