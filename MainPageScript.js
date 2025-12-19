// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // Select buttons
  const firstAidGuidelinesBtn = document.getElementById("guidelinesBtn"); // Correct ID
  const resourcesBtn = document.getElementById("resourcesBtn");
  const contactsBtn = document.getElementById("contactsBtn");

  // Attach event listeners
  firstAidGuidelinesBtn.addEventListener("click", () => {
      window.location.href = "FirstAidGuidelines.html"; // Redirect to Guidelines page
  });

  resourcesBtn.addEventListener("click", () => {
      window.location.href = "location.html"; // Redirect to Resources page
  });

  contactsBtn.addEventListener("click", () => {
      window.location.href = "emergencycontact.html"; // Redirect to Emergency Contacts page
  });
});
