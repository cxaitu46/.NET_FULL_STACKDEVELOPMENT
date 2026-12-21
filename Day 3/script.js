// Toggle between light and dark themes.
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkMode = document.body.classList.contains("dark");
  themeBtn.textContent = darkMode ? "☀️" : "🌙";
  themeBtn.setAttribute("aria-label", darkMode ? "Switch to light theme" : "Switch to dark theme");
});

// Demonstration contact form: displays a message but does not send email.
const contactForm = document.getElementById("contactForm");
const message = document.getElementById("message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "Thank you! Your message was submitted in this demo.";
  message.style.color = "green";
  contactForm.reset();
});
