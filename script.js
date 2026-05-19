const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(e){

  e.preventDefault();

  alert("Message Sent Successfully!");

  contactForm.reset();

});

// Hamburger Menu
// Grab the two elements
const btn  = document.querySelector('#menu-btn');
const menu = document.querySelector('#menu');

// Listen for a click
btn.addEventListener('click', () => {

  // Toggle the .open class on both
  btn.classList.toggle('open');
  menu.classList.toggle('open');

  // Update accessibility attribute
  const isOpen = btn.classList.contains('open');
  btn.setAttribute('aria-expanded', isOpen);
});