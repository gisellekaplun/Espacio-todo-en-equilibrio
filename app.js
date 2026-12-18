// Configurá el número en formato internacional, solo dígitos y sin el signo +.
// Ejemplo de Argentina: 54911XXXXXXXX
const WHATSAPP_NUMBER = "5491156668870";
const WHATSAPP_MESSAGE = "Hola, quiero consultar por un turno en Espacio Todo en Equilibrio.";

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
toggle?.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
  nav?.classList.toggle("is-open", !isOpen);
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Abrir menú");
}));

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  if (WHATSAPP_NUMBER) {
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    link.target = "_blank";
    link.rel = "noreferrer";
  } else {
    link.href = "#contacto";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.alert("Para activar las reservas directas, agregá el número de WhatsApp en app.js.");
    });
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
