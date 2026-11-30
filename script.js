
/* ==================================
   KIVO - INTERACTIVE WEBSITE
================================== */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("active");

  menuToggle.textContent =
    navigation.classList.contains("active") ? "×" : "☰";
});

document.querySelectorAll(".navigation a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});


/* ==================================
   SERVICE INFORMATION
================================== */

const services = [

  {
    number: "01",
    title: "Social Media Content",

    short: "Writing that gives your social media presence a clear and consistent voice.",

    description:
      "Social media content is the written communication a brand shares across platforms such as Instagram, Facebook and LinkedIn. It helps businesses introduce themselves, share updates, communicate with audiences and build an online identity.",

    includes: [
      "Instagram and Facebook captions",
      "Promotional social media texts",
      "Brand announcements",
      "Content calendar writing",
      "Engaging audience-focused captions"
    ],

    audience:
      "Restaurants, cafés, clothing stores, small businesses, online shops and content creators.",

    importance:
      "Clear and consistent writing helps a business communicate its personality, explain its offerings and maintain a recognisable online presence."
  },


  {
    number: "02",
    title: "Copywriting",

    short: "Persuasive writing designed to communicate value and encourage action.",

    description:
      "Copywriting is the process of creating written messages that encourage a reader to take an action. This could include discovering a product, exploring a service, making an enquiry or learning more about a business.",

    includes: [
      "Advertising copy",
      "Sales messages",
      "Promotional headlines",
      "Call-to-action writing",
      "Marketing campaign text"
    ],

    audience:
      "Businesses, startups, online stores, service providers and personal brands.",

    importance:
      "Good copywriting communicates the value of an offering clearly and helps potential customers understand why it may be relevant to them."
  },


  {
    number: "03",
    title: "Blog & Article Writing",

    short: "Informative and engaging articles that communicate ideas in depth.",

    description:
      "Blog and article writing involves developing longer pieces of content around a particular topic. It can educate readers, answer questions, share insights and communicate useful information.",

    includes: [
      "Informative blog articles",
      "Educational content",
      "Business articles",
      "Research-based writing",
      "Website blog content"
    ],

    audience:
      "Businesses, educational platforms, websites, organisations and digital creators.",

    importance:
      "Well-structured articles help readers understand topics, discover useful information and engage more deeply with a brand."
  },


  {
    number: "04",
    title: "Website Content",

    short: "Clear website writing that introduces a business and explains what it offers.",

    description:
      "Website content is the written material visitors read when exploring a business website. It explains the brand, its services, its values and the ways customers can get in touch.",

    includes: [
      "Homepage content",
      "About Us pages",
      "Service descriptions",
      "Contact page writing",
      "Website headlines and introductions"
    ],

    audience:
      "Startups, small businesses, online stores, agencies and independent professionals.",

    importance:
      "Website content gives visitors a clear understanding of a business and helps them navigate its offerings."
  },


  {
    number: "05",
    title: "Product Descriptions",

    short: "Thoughtful product writing that communicates features and benefits.",

    description:
      "Product descriptions explain what a product is, what it offers and what makes it useful. They help customers understand products before making a purchasing decision.",

    includes: [
      "Product titles",
      "Detailed product descriptions",
      "Product feature explanations",
      "Product benefits",
      "E-commerce listing content"
    ],

    audience:
      "Online shops, clothing brands, beauty businesses, lifestyle brands and product-based companies.",

    importance:
      "Clear descriptions help customers understand what they are considering and make product information easier to navigate."
  },


  {
    number: "06",
    title: "Scriptwriting",

    short: "Structured scripts that help creators communicate their ideas effectively.",

    description:
      "Scriptwriting involves preparing written material for videos and other forms of spoken content. A well-organised script helps communicate a message in a clear and engaging sequence.",

    includes: [
      "YouTube video scripts",
      "Short-form video scripts",
      "Promotional video scripts",
      "Educational video scripts",
      "Introductory and presentation scripts"
    ],

    audience:
      "YouTubers, Instagram creators, educational platforms, businesses and digital content creators.",

    importance:
      "A structured script helps creators organise information, maintain a clear message and communicate more effectively."
  },


  {
    number: "07",
    title: "Advertising & Promotional Writing",

    short: "Creative promotional messages that communicate a brand's offerings.",

    description:
      "Advertising and promotional writing is used to introduce products, announce offers, communicate campaigns and share important business updates.",

    includes: [
      "Advertisement headlines",
      "Promotional messages",
      "Campaign descriptions",
      "Product launch announcements",
      "Business offers and announcements"
    ],

    audience:
      "Retail stores, restaurants, online businesses, startups and growing brands.",

    importance:
      "Well-written promotional content makes offers easier to understand and communicates important information to potential customers."
  },


  {
    number: "08",
    title: "Brand Messaging",

    short: "Developing a consistent voice that communicates what a brand represents.",

    description:
      "Brand messaging is the way a business communicates its identity, values, purpose and personality through words. It helps create consistency across different platforms and customer interactions.",

    includes: [
      "Business descriptions",
      "Brand introductions",
      "Brand voice development",
      "Mission and vision statements",
      "Professional business profiles"
    ],

    audience:
      "Startups, entrepreneurs, personal brands, small businesses and established companies.",

    importance:
      "Consistent brand messaging helps people understand what a business represents and what they can expect from it."
  }

];


/* ==================================
   GENERATE SERVICE CARDS
================================== */

const serviceGrid = document.getElementById("serviceGrid");

services.forEach(service => {

  const card = document.createElement("article");

  card.className = "service-card";

  card.tabIndex = 0;
  card.setAttribute("role", "button");

  card.setAttribute(
    "aria-label",
    "Explore " + service.title
  );

  card.innerHTML = `
    <span class="service-index">${service.number} / KIVO SERVICE</span>

    <div>
      <h3>${service.title}</h3>
      <p>${service.short}</p>
    </div>

    <div class="service-arrow">↗</div>
  `;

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


/* ==================================
   SERVICE DETAIL POPUP
================================== */

const modal = document.getElementById("serviceModal");

const modalClose = document.getElementById("modalClose");

function openService(service) {

  document.getElementById("modalNumber").textContent =
    service.number + " / OUR SERVICES";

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

  modal.classList.add("active");

  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

}


/* CLOSE POPUP */

function closeService() {

  modal.classList.remove("active");

  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

}

modalClose.addEventListener("click", closeService);

modal.addEventListener("click", event => {

  if (event.target === modal) {
    closeService();
  }

});

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeService();
  }

});


/* CONTACT BUTTON INSIDE SERVICE POPUP */

document.getElementById("modalContact").addEventListener("click", () => {

  closeService();

});


/* ==================================
   CONTACT FORM
================================== */

const contactForm = document.getElementById("contactForm");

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


  // REPLACE THIS WITH KIVO'S BUSINESS EMAIL

  const businessEmail = "kivo.in.official@gmail.com";


  if (
    businessEmail === "YOUR_EMAIL_HERE" ||
    !businessEmail.includes("@")
  ) {

    formMessage.textContent =
      "The business email has not been configured yet.";

    return;

  }


  const subject = encodeURIComponent(
    "New KIVO enquiry - " + service
  );

  const body = encodeURIComponent(

    "NEW PROJECT ENQUIRY\n\n" +

    "Name: " + name + "\n" +

    "Business: " + business + "\n" +

    "Email: " + email + "\n" +

    "Service: " + service + "\n\n" +

    "Project details:\n" + message

  );


  const mailLink =
    "mailto:" + businessEmail +
    "?subject=" + subject +
    "&body=" + body;


  formMessage.textContent =
    "Opening your email application...";

  window.location.href = mailLink;

});


/* ==================================
   END OF KIVO JAVASCRIPT
================================== */


