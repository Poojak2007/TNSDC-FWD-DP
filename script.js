// Button click event

document.getElementById("hireBtn").addEventListener("click", () => {

  alert("Thank you for your interest! You can contact me below.");

});

// Contact form submission

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("Your message has been sent successfully!");

  this.reset();

});