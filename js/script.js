// Mobile Menu Toggle
const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
mobileMenuButton.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Section fade-in animation on scroll
const sections = document.querySelectorAll(".section-fade-in");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.1,
  }
);

sections.forEach((section) => {
  observer.observe(section);
});

// Shrink header on scroll
const header = document.getElementById("header");
window.onscroll = function () {
  if (window.scrollY > 50) {
    header.classList.add("py-2");
    header.classList.remove("py-4");
  } else {
    header.classList.add("py-4");
    header.classList.remove("py-2");
  }
};

// Contact Button to WhatsApp
const inquiryBtn = document.getElementById("send-inquiry-btn");
inquiryBtn.addEventListener("click", () => {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // PENTING: Ganti dengan nomor WhatsApp Anda yang benar
  const waNumber = "6285732325495";

  const waText = `Halo, nama saya ${name || "Customer"}.

${message}

(Email: ${email || "tidak diisi"})`;

  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;
  window.open(waUrl, "_blank");
});
