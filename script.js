  // 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// 2. Interactive Monthly / Yearly Pricing Toggle
const billingToggle = document.getElementById("billingToggle");
const amounts = document.querySelectorAll(".amount");

billingToggle.addEventListener("change", () => {
  amounts.forEach((amount) => {
    const newPrice = billingToggle.checked
      ? amount.getAttribute("data-yearly")
      : amount.getAttribute("data-monthly");
    amount.textContent = `$${newPrice}`;
  });
});

// 3. FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    const isActive = item.classList.contains("active");

    // Close all other items first
    faqItems.forEach((other) => {
      other.classList.remove("active");
      other.querySelector("span").textContent = "+";
    });

    if (!isActive) {
      item.classList.add("active");
      question.querySelector("span").textContent = "−";
    }
  });
});

// 4. Demo Request Form Validation & Feedback
const demoForm = document.getElementById("demoForm");
const formMessage = document.getElementById("formMessage");

demoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const teamSize = document.getElementById("teamSize").value;

  if (!name || !email || !teamSize) {
    formMessage.textContent = "Please fill in all fields before submitting.";
    formMessage.className = "form-message error";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid work email address.";
    formMessage.className = "form-message error";
    return;
  }

  formMessage.textContent = `Thanks, ${name}! Your demo request has been received.`;
  formMessage.className = "form-message success";
  demoForm.reset();
});