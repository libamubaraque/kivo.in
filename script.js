
/* ---------------- CONTACT FORM ---------------- */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const business = document.getElementById("business").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (!name || !email || !service || !message) {
      formMessage.textContent =
        "Please complete all the required fields.";
      return;
    }

    const businessEmail = "kivo.in.official@gmail.com";

    const subject = "New KIVO Enquiry - " + service;

    const body =
      "NEW KIVO PROJECT ENQUIRY\n\n" +
      "Name: " + name + "\n" +
      "Business: " + (business || "Not provided") + "\n" +
      "Email: " + email + "\n" +
      "Service: " + service + "\n\n" +
      "Project details:\n" + message;

    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + encodeURIComponent(businessEmail) +
      "&su=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    formMessage.textContent =
      "Opening Gmail with your enquiry...";

    const gmailWindow = window.open(
      gmailUrl,
      "_blank"
    );

    if (!gmailWindow) {
      window.location.href = gmailUrl;
    }
  });
}

/* ---------------- END OF CONTACT FORM ---------------- */
