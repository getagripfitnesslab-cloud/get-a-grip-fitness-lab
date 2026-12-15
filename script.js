const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector("#form-status");
const focusOptions = document.querySelectorAll(".focus-option");
const focusRecommendation = document.querySelector("#focus-recommendation");
const focusSubmit = document.querySelector("#focus-submit");
const interestSelect = document.querySelector("#interest");
const messageInput = document.querySelector("#message");
const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryCards = document.querySelectorAll(".gallery-card");

let selectedFocus;

document.querySelector("#year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isOpen);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  });
});

focusOptions.forEach((option) => {
  option.addEventListener("click", () => {
    focusOptions.forEach((item) => item.setAttribute("aria-pressed", String(item === option)));
    selectedFocus = option;
    focusRecommendation.textContent = `${option.dataset.message} Coach Deepum can help you start with a personal ${option.dataset.interest.toLowerCase()} plan.`;
    focusSubmit.disabled = false;
  });
});

focusSubmit.addEventListener("click", () => {
  if (!selectedFocus) return;
  interestSelect.value = selectedFocus.dataset.interest;
  messageInput.value = selectedFocus.dataset.message;
  document.querySelector("#book").scrollIntoView({ behavior: "smooth" });
  document.querySelector("#name").focus({ preventScroll: true });
});

galleryFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const type = filter.dataset.galleryFilter;
    galleryFilters.forEach((item) => {
      const isSelected = item === filter;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
    galleryCards.forEach((card) => {
      card.hidden = type !== "all" && card.dataset.mediaType !== type;
    });
  });
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".program-card, .gallery-card, .coach-content, .event-row, .community-content").forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const data = new FormData(bookingForm);
  const subject = `Booking enquiry — ${data.get("interest")}`;
  const body = [
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Interested in: ${data.get("interest")}`,
    `Message: ${data.get("message") || "No additional message"}`,
  ].join("\n");
  const mailto = `mailto:getagripfitnesslab@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.textContent = "Opening your email app with the booking request. Send the message there to reach our team.";
  window.location.href = mailto;
});
