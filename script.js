const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const service = String(formData.get("service") || "").trim();

    formMessage.textContent = `Thanks ${name || "there"}! Your ${service || "request"} was received. We will contact you soon.`;
    contactForm.reset();
  });
}
