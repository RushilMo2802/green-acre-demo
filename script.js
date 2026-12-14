// ===================== QUICK CUSTOMISATION =====================
// Change this to your WhatsApp number. Use country code + digits only.
// Example India: 91 followed by your 10-digit mobile number. No +, spaces or dashes.
const WHATSAPP_PHONE = "919876543210";

// Change the farm stay name in index.html (search for "Green Acre Farm Stay").
// Change stay package names and sample prices in the three stay cards in index.html.
// Change gallery and section photos by replacing the Unsplash URLs in index.html.

function makeWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

const defaultMessage = "Hello Green Acre Farm Stay! I'd like to enquire about availability and packages.";
document.getElementById("heroWhatsApp").href = makeWhatsAppUrl(defaultMessage);

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const date = document.getElementById("visitDate").value;
  const guests = document.getElementById("guestCount").value;
  const stay = document.getElementById("stayType").value;

  if (!name || !date || !guests || Number(guests) < 1) return;

  const message = [
    "Hello Green Acre Farm Stay! I'd like to make a booking enquiry.",
    "",
    `Name: ${name}`,
    `Preferred date: ${date}`,
    `Number of guests: ${guests}`,
    `Type of stay: ${stay}`,
    "",
    "Please share availability and package details. Thank you!"
  ].join("\\n");

  window.open(makeWhatsAppUrl(message), "_blank", "noopener,noreferrer");
});

// Stay-card enquiry links preselect the matching package in the form.
document.querySelectorAll("[data-stay]").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("stayType").value = link.dataset.stay;
  });
});

// Keep footer phone display and click-to-call link synced with the WhatsApp number.
const footerPhone = document.getElementById("footerPhone");
const phoneDigits = WHATSAPP_PHONE;
const formattedPhone = phoneDigits.length === 12
  ? `+${phoneDigits.slice(0, 2)} ${phoneDigits.slice(2, 7)} ${phoneDigits.slice(7)}`
  : `+${phoneDigits}`;
footerPhone.textContent = formattedPhone;
footerPhone.href = `tel:+${phoneDigits}`;

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation menu.
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navToggle.textContent = open ? "×" : "☰";
});
siteNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    navToggle.textContent = "☰";
  });
});

// Disallow dates in the past using the visitor's local date.
const dateInput = document.getElementById("visitDate");
const today = new Date();
dateInput.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
