// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Contact Form Validation
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");
const formSuccess = document.getElementById("formSuccess");

function setError(input, errorElementId, message) {
  const errorEl = document.getElementById(errorElementId);
  errorEl.textContent = message;
  input.classList.add("input-error");
}

function clearError(input, errorElementId) {
  const errorEl = document.getElementById(errorElementId);
  errorEl.textContent = "";
  input.classList.remove("input-error");
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formSuccess.textContent = "";

  let isValid = true;

  // Name validation
  const nameVal = nameInput.value.trim();
  if (nameVal === "") {
    setError(nameInput, "nameError", "Please enter your full name.");
    isValid = false;
  } else if (nameVal.length < 2) {
    setError(nameInput, "nameError", "Name must be at least 2 characters.");
    isValid = false;
  } else {
    clearError(nameInput, "nameError");
  }

  // Email validation
  const emailVal = emailInput.value.trim();
  if (emailVal === "") {
    setError(emailInput, "emailError", "Please enter your email address.");
    isValid = false;
  } else if (!validateEmail(emailVal)) {
    setError(emailInput, "emailError", "Please enter a valid email address.");
    isValid = false;
  } else {
    clearError(emailInput, "emailError");
  }

  // Subject validation
  const subjectVal = subjectInput.value.trim();
  if (subjectVal === "") {
    setError(subjectInput, "subjectError", "Please enter a subject.");
    isValid = false;
  } else {
    clearError(subjectInput, "subjectError");
  }

  // Message validation
  const messageVal = messageInput.value.trim();
  if (messageVal === "") {
    setError(messageInput, "messageError", "Please enter your message.");
    isValid = false;
  } else if (messageVal.length < 10) {
    setError(messageInput, "messageError", "Message must be at least 10 characters long.");
    isValid = false;
  } else {
    clearError(messageInput, "messageError");
  }

  if (isValid) {
    formSuccess.textContent = "Thank you, Harshith has received your message!";
    contactForm.reset();
  }
});