"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".site-nav");

if (menuToggle && siteNavigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.querySelector(".sr-only").textContent = isOpen ? "Open navigation" : "Close navigation";
    siteNavigation.classList.toggle("is-open", !isOpen);
  });

  siteNavigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.querySelector(".sr-only").textContent = "Open navigation";
      siteNavigation.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNavigation.classList.contains("is-open")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.querySelector(".sr-only").textContent = "Open navigation";
      siteNavigation.classList.remove("is-open");
      menuToggle.focus();
    }
  });
}

function showFormError(form, status, message, field) {
  status.textContent = message;
  status.classList.add("is-error");
  if (field) {
    field.focus();
  }
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const contactStatus = document.querySelector("#contact-status");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactStatus.classList.remove("is-error");
    contactStatus.textContent = "";

    if (!contactForm.checkValidity()) {
      const invalidField = contactForm.querySelector(":invalid");
      showFormError(contactForm, contactStatus, "Please complete the required fields with valid details.", invalidField);
      return;
    }

    contactStatus.textContent = "Thanks for your message. This project demo does not send or store submissions.";
    contactForm.reset();
  });
}

const signupForm = document.querySelector("#signup-form");
if (signupForm) {
  const signupStatus = document.querySelector("#signup-status");
  const passwordField = document.querySelector("#password");
  const confirmPasswordField = document.querySelector("#confirm-password");
  const courseSelect = document.querySelector("#course-choice");

  const requestedCourse = new URLSearchParams(window.location.search).get("course");
  if (requestedCourse && courseSelect.querySelector(`option[value="${CSS.escape(requestedCourse)}"]`)) {
    courseSelect.value = requestedCourse;
  }

  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    signupStatus.classList.remove("is-error");
    signupStatus.textContent = "";

    if (!signupForm.checkValidity()) {
      const invalidField = signupForm.querySelector(":invalid");
      showFormError(signupForm, signupStatus, "Please check the highlighted fields and complete the form.", invalidField);
      return;
    }

    if (passwordField.value !== confirmPasswordField.value) {
      showFormError(signupForm, signupStatus, "The passwords do not match. Please try again.", confirmPasswordField);
      return;
    }

    signupStatus.textContent = "You're all set! This is a demo—your details have not been sent or saved.";
    signupForm.reset();
    courseSelect.value = "";
  });
}
