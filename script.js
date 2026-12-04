// Dark / Light Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
});

// Interactive Hero Button
const ctaBtn = document.getElementById("cta-btn");
const greetingOutput = document.getElementById("greeting-output");

ctaBtn.addEventListener("click", () => {
  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  greetingOutput.textContent = `Hello! You clicked the button at ${time}.`;
});

// Contact Form Submission Handling
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
  contactForm.reset();
});
