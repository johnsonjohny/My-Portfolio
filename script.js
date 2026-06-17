const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-profile-photo]").forEach((photo) => {
  photo.addEventListener("error", () => {
    photo.classList.add("is-missing");
  });
});

document.querySelector("[data-contact-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const topic = String(formData.get("topic") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const method = String(formData.get("method") || "whatsapp");

  const preparedMessage = [
    `Hi Johnson, I am ${name}.`,
    `Email: ${email}`,
    `Opportunity: ${topic}`,
    "",
    message,
  ].join("\n");

  if (method === "email") {
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(preparedMessage);
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=johnsonjohnym5@gmail.com&su=${subject}&body=${body}`,
      "_blank",
      "noopener,noreferrer"
    );
    return;
  }

  window.open(
    `https://wa.me/918078242163?text=${encodeURIComponent(preparedMessage)}`,
    "_blank",
    "noopener,noreferrer"
  );
});
