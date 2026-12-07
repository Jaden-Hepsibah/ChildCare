const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    }
  });
}

const bookingForm = document.querySelector("#booking-form");
const bookingMessage = document.querySelector("#booking-message");
const serviceSelect = document.querySelector("#service-select");
const bookingDate = document.querySelector("#booking-date");

if (bookingDate) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  bookingDate.min = localToday;
}

document.querySelectorAll("[data-book-service]").forEach((button) => {
  button.addEventListener("click", () => {
    if (serviceSelect) serviceSelect.value = button.dataset.bookService;
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => serviceSelect?.focus({ preventScroll: true }), 450);
  });
});

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const startTime = bookingForm.elements.startTime.value;
  const endTime = bookingForm.elements.endTime.value;
  if (endTime <= startTime) {
    bookingForm.elements.endTime.setCustomValidity("Please choose an end time after the start time.");
    bookingForm.elements.endTime.reportValidity();
    bookingForm.elements.endTime.addEventListener("input", () => {
      bookingForm.elements.endTime.setCustomValidity("");
    }, { once: true });
    return;
  }

  bookingForm.elements.endTime.setCustomValidity("");
  bookingMessage.textContent = "Thank you for choosing CareNest. Your booking request has been received. Our team will contact you to confirm availability and the next steps. This is a demonstration only; your request was not sent and no childcare reservation was created.";
  bookingMessage.classList.add("is-visible");
  bookingMessage.focus?.();
  bookingForm.reset();
  if (bookingDate) {
    const today = new Date();
    bookingDate.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  }
});

const contactForm = document.querySelector("#contact-form");
const contactMessage = document.querySelector("#contact-message");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  contactMessage.textContent = "Thank you for your enquiry. This is a demonstration form only; your message has not been sent or stored.";
  contactMessage.classList.add("is-visible");
  contactForm.reset();
});

document.querySelectorAll("[data-contact-link]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  });
});

const modal = document.querySelector("#info-modal");
const modalContent = document.querySelector("#modal-content");
const modalCopy = {
  privacy: {
    title: "Privacy Policy",
    paragraphs: [
      "CareNest is a website prototype. Booking and contact forms validate entries in your browser and display a demonstration confirmation only. Form information is not transmitted to a server or stored by this prototype.",
      "Do not enter real or sensitive child or family information. If this service launches, a complete privacy policy and secure data-handling process will be provided."
    ]
  },
  terms: {
    title: "Terms and Conditions",
    paragraphs: [
      "This website demonstrates a proposed childcare service. Service descriptions, caregiver profiles, safety measures, dashboard content and testimonials are illustrative and are not commitments or claims of live operations.",
      "Submitting a form does not create a childcare reservation or confirm availability. Any future service would require direct confirmation of arrangements, terms and pricing."
    ]
  }
};

document.querySelectorAll("[data-modal-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const content = modalCopy[link.dataset.modalLink];
    if (!content || !modal || !modalContent) return;
    modalContent.replaceChildren();
    const heading = document.createElement("h2");
    heading.textContent = content.title;
    modalContent.append(heading);
    content.paragraphs.forEach((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      modalContent.append(paragraph);
    });
    modal.showModal();
  });
});

document.querySelector(".modal-close")?.addEventListener("click", () => modal?.close());
modal?.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const revealElements = document.querySelectorAll(
  ".service-card, .step, .caregiver-card, .gallery-item, .safety-point, .dash-card, .value-item"
);
if ("IntersectionObserver" in window) {
  revealElements.forEach((element) => element.setAttribute("data-reveal", ""));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
}
