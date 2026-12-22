// ===== Menu hamburger =====
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("main-nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
}

toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") setMenu(false); // referme après un clic sur un lien
});

// ===== Formulaire de réservation =====
const form = document.getElementById("booking-form");
const status = document.getElementById("booking-status");
const dateInput = document.getElementById("date");
const today = new Date().toISOString().split("T")[0];
dateInput.min = today; // impossible de choisir une date passée

function setError(field, message) {
  document.getElementById(field + "-error").textContent = message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = form.nom.value.trim();
  const date = form.date.value;
  const personnes = Number(form.personnes.value);

  const nomOk = nom.length >= 2;
  const dateOk = date !== "" && date >= today;
  const personnesOk = Number.isInteger(personnes) && personnes >= 1 && personnes <= 20;

  setError("nom", nomOk ? "" : "Entrez votre nom (2 caractères minimum).");
  setError("date", dateOk ? "" : "Choisissez une date à partir d'aujourd'hui.");
  setError("personnes", personnesOk ? "" : "Indiquez entre 1 et 20 personnes.");

  if (nomOk && dateOk && personnesOk) {
    status.textContent = `Merci ${nom} ! Table pour ${personnes} le ${date} enregistrée.`;
    form.reset();
    form.personnes.value = 2;
  } else {
    status.textContent = "";
  }
});
