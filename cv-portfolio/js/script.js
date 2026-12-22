// ===== Mode sombre / clair (mémorisé dans localStorage) =====
const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");

if (localStorage.getItem("cv-theme") === "dark") {
  root.dataset.theme = "dark";
}

themeButton.addEventListener("click", () => {
  const isDark = root.dataset.theme === "dark";
  root.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("cv-theme", root.dataset.theme);
});

// ===== Bouton retour en haut =====
const topButton = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  topButton.hidden = window.scrollY < 400;
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Barres de compétences animées à l'apparition =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + "%";
      observer.unobserve(entry.target);
    }
  });
});
document.querySelectorAll(".fill").forEach((bar) => observer.observe(bar));

// ===== Validation du formulaire de contact =====
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(field, message) {
  document.getElementById(field + "-error").textContent = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = form.nom.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let valid = true;

  setError("nom", nom.length < 2 ? "Entrez votre nom (2 caractères minimum)." : "");
  setError("email", emailPattern.test(email) ? "" : "Entrez une adresse email valide.");
  setError("message", message.length < 10 ? "Le message doit contenir au moins 10 caractères." : "");

  valid = nom.length >= 2 && emailPattern.test(email) && message.length >= 10;
  status.textContent = valid ? "Message prêt à être envoyé. Merci !" : "";
  if (valid) form.reset();
});

// ===== Lien actif dans la navigation selon la section visible =====
const navLinks = document.querySelectorAll(".nav-links a");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) =>
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
      );
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
