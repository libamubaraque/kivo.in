
/* ==================================================
   KIVO. — WEBSITE JAVASCRIPT
================================================== */

"use strict";

/* ---------------- MOBILE NAVIGATION ---------------- */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.textContent = isOpen ? "×" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}


/* ---------------- SERVICE INFORMATION ---------------- */

const services = [
  {
    number: "01",
    title: "Social Media Content",
    short: "Writing that gives your social media presence a clear and consistent voice.",
    description: "Social media content is the written communication a brand shares across platforms such as Instagram, Facebook and LinkedIn.",
    includes: [
      "Instagram and Facebook captions",
      "Promotional social media texts",
      "Brand announcements",
      "Content calendar writing",
      "Audience-focused captions"
    ],
    audience: "Restaurants, cafés, clothing stores, small businesses, online shops and content creators.",
    importance: "Clear and consistent writing helps a business communicate its personality and maintain a recognisable online presence."
  },
  {
    number: "02",
    title: "Copywriting",
    short: "Persuasive writing designed to communicate value and encourage action.",
    description: "Copywriting creates written messages that encourage readers to discover a product, explore a service or make an enquiry.",
    includes: [
      "Advertising copy",
      "Sales messages",
      "Promotional headlines",
      "Call-to-action writing",
      "Marketing campaign text"
    ],
    audience: "Businesses, startups, online stores, service providers and personal brands.",
    importance: "Good copywriting communicates the value of an offering clearly and helps potential customers understand its relevance."
  },
  {
    number: "03",
    title: "Blog & Article Writing",
    short: "Informative and engaging articles that communicate ideas in depth.",
    description: "Blog and article writing develops longer pieces of content around a topic to educate readers, answer questions and share insights.",
    includes: [
      "Informative blog articles",
      "Educational content",
      "Business articles",
      "Research-based writing",
      "Website blog content"
    ],
    audience: "Businesses, educational platforms, websites, organisations and digital creators.",
    importance: "Well-structured articles help readers understand topics and discover useful information."
  },
  {
    number: "04",
    title: "Website Content",
    short: "Clear website writing that introduces a business and explains what it offers.",
    description: "Website content is the written material visitors read when exploring a business website.",
    includes: [
      "Homepage content",
      "About Us pages",
      "Service descriptions",
      "Contact page writing",
      "Website headlines and introductions"
    ],
    audience: "Startups, small businesses, online stores, agencies and independent professionals.",
    importance: "Good website content gives visitors a clear understanding of a business and helps them navigate its offerings."
  },
  {
    number: "05",
    title: "Product Descriptions",
    short: "Thoughtful product writing that communicates features and benefits.",
    description: "Product descriptions explain what a product is, what it offers and what makes it useful.",
    includes: [
      "Product titles",
      "Detailed product descriptions",
      "Product feature explanations",
      "Product benefits",
      "E-commerce listing content"
    ],
    audience: "Online shops, clothing brands, beauty businesses, lifestyle brands and product-based companies.",
    importance: "Clear descriptions help customers understand products and make information easier to navigate."
  },
  {
    number: "06",
    title: "Scriptwriting",
    short: "Structured scripts that help creators communicate their ideas effectively.",
    description: "Scriptwriting prepares written material for videos and spoken content in a clear and engaging sequence.",
    includes: [
      "YouTube video scripts",
      "Short-form video scripts",
      "Promotional video scripts",
      "Educational video scripts",
      "Presentation scripts"
    ],
    audience: "YouTubers, Instagram creators, educational platforms, businesses and digital content creators.",
    importance: "A structured script helps creators organise information and communicate effectively."
  },
  {
    number: "07",
    title: "Advertising & Promotional Writing",
    short: "Creative promotional messages that communicate a brand's offerings.",
    description: "Advertising and promotional writing introduces products, announces offers and communicates campaigns.",
    includes: [
      "Advertisement headlines",
      "Promotional messages",
      "Campaign descriptions",
      "Product launch announcements",
      "Business offers and announcements"
    ],
    audience: "Retail stores, restaurants, online businesses, startups and growing brands.",
    importance: "Well-written promotional content makes offers easier to understand and communicates important information."
  },
  {
    number: "08",
    title: "Brand Messaging",
    short: "Developing a consistent voice that communicates what a brand represents.",
    description: "Brand messaging communicates a business's identity, values, purpose and personality through words.",
    includes: [
      "Business descriptions",
      "Brand introductions",
      "Brand voice development",
      "Mission and vision statements",
      "Professional business profiles"
    ],
    audience: "Startups, entrepreneurs, personal brands, small businesses and established companies.",
    importance: "Consistent brand messaging helps people understand what a business represents and what they can expect from it."
  }
];


/* ---------------- GENERATE SERVICE CARDS ---------------- */

const serviceGrid = document.getElementById("serviceGrid");

if (serviceGrid) {
  services.forEach(service => {
    const card = document.createElement("article");

    card.className = "service-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "Explore " + service.title);

    const index = document.createElement("span");
    index.className = "service-index";
    index.textContent = service.number + " / KIVO SERVICE";

    const content = document.createElement("div");

    const heading = document.createElement("h3");
    heading.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.short;

    content.append(heading, description);

    const arrow = document.createElement("div");
    arrow.className = "service-arrow";
    arrow.textContent = "↗";

    card.append(index, content, arrow);

    card.addEventListener("click", () => {
      openService(service);
    });

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openService(service);
      }
    });

    serviceGrid.appendChild(card);
  });
}


/* ---------------- SERVICE DETAIL POPUP ---------------- */

const modal = document.getElementById("serviceModal");
let lastFocusedElement = null;
const modalClose = document.getElementById("modalClose");

function openService(service) {
  if (!modal) return;

  document.getElementById("modalNumber").textContent =
    service.number + " / KIVO SERVICE";

  document.getElementById("modalTitle").textContent =
    service.title;

  document.getElementById("modalDescription").textContent =
    service.description;

  document.getElementById("modalAudience").textContent =
    service.audience;

  document.getElementById("modalImportance").textContent =
    service.importance;

  const includes = document.getElementById("modalIncludes");

  includes.innerHTML = "";

  service.includes.forEach(item => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    includes.appendChild(listItem);
  });

  lastFocusedElement = document.activeElement;
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (modalClose) {
    modalClose.focus();
  }
}

function closeService() {
  if (!modal) return;

  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
}

if (modalClose) {
  modalClose.addEventListener("click", closeService);
}

if (modal) {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeService();
    }
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeService();
  }
});

const modalContact = document.getElementById("modalContact");

if (modalContact) {
  modalContact.addEventListener("click", closeService);
}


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
      if (formMessage) {
        formMessage.textContent = "Please complete all the required fields.";
      }
      return;
    }

    const subject = "New KIVO enquiry - " + service;

    const body =
      "NEW KIVO PROJECT ENQUIRY\n\n" +
      "Name: " + name + "\n" +
      "Business: " + (business || "Not provided") + "\n" +
      "Email: " + email + "\n" +
      "Service: " + service + "\n\n" +
      "Project details:\n" + message;

    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + encodeURIComponent("kivo.in.official@gmail.com") +
      "&su=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    if (formMessage) {
      formMessage.textContent =
        "Opening Gmail with your enquiry prepared. Please review it and press Send.";
    }

    window.location.href = gmailUrl;
  });
}


/* ---------------- END OF KIVO JAVASCRIPT ---------------- */


/* ---------------- POLISH & ACCESSIBILITY ---------------- */

// Close the mobile menu with Escape and when the visitor taps outside it.
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation && navigation.classList.contains("active")) {
    navigation.classList.remove("active");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.focus();
    }
  }
});

document.addEventListener("click", event => {
  if (!navigation || !menuToggle || !navigation.classList.contains("active")) return;
  if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) {
    navigation.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

// Add subtle entrance reveals without hiding content if the browser lacks support.
const revealTargets = document.querySelectorAll(
  ".about-copy, .statement-band, .section-top, .section-title-row, .service-card, .work-card, .process-heading, .process-list article, .contact-heading, .contact-form"
);
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.body.classList.add("reveal-ready");
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.transitionDelay = (index % 4) * 70 + "ms";
  });
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(element => revealObserver.observe(element));
}

// Give the sticky header a light shadow after scrolling.
const siteHeader = document.querySelector(".site-header");
if (siteHeader) {
  const updateHeader = () => siteHeader.classList.toggle("scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}


// KIVO front-page contact strip: opens a pre-addressed email draft.
// This is intentionally transparent: it does not silently subscribe/store visitor data.
const connectForm = document.getElementById("connectForm");
if (connectForm) {
  connectForm.addEventListener("submit", event => {
    event.preventDefault();
    const emailField = document.getElementById("connectEmail");
    const note = document.getElementById("connectNote");
    if (!emailField || !emailField.reportValidity()) return;
    const subject = encodeURIComponent("Let's connect with KIVO");
    const body = encodeURIComponent("Hello KIVO,\n\nYou can reach me at: " + emailField.value + "\n\nI'd love to know more about your services.");
    const mailto = "mailto:kivo.in.official@gmail.com?subject=" + subject + "&body=" + body;
    if (note) note.textContent = "Your email app is opening with a message to KIVO. Please review and send it there.";
    window.location.href = mailto;
  });
}
