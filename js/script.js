"use strict";

// Menú y sección visible
const header = document.querySelector(".header");
const toggle = header.querySelector(".menu-toggle");
const navigation = [...header.querySelectorAll('nav a[href^="#"]')];
const sections = navigation.map(link => document.querySelector(link.hash));

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", event => {
  if (!header.contains(event.target) || event.target.closest("a")) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia("(min-width: 55rem)").addEventListener("change", () => setMenu(false));

function updateSection() {
  const limit = header.offsetHeight + innerHeight * .22;
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= limit) active = i;
  });
  if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) active = sections.length - 1;
  if (navigation[active].hasAttribute("aria-current")) return;
  navigation.forEach(link => link.removeAttribute("aria-current"));
  navigation[active].setAttribute("aria-current", "location");
}

window.addEventListener("scroll", updateSection, { passive: true });
window.addEventListener("resize", updateSection);
updateSection();

// Las fotos solo cambian cuando el visitante lo indica.
const slides = [...document.querySelectorAll(".slides img")];
const controls = document.querySelector(".slide-controls");
let currentSlide = 0;
function changeSlide(step) {
  currentSlide = (currentSlide + step + slides.length) % slides.length;
  slides.forEach((slide, index) => {
    slide.classList.toggle("current", index === currentSlide);
    slide.setAttribute("aria-hidden", String(index !== currentSlide));
  });
  const n = currentSlide + 1;
  controls.querySelector("b").textContent = String(n).padStart(2, "0");
  controls.style.setProperty("--progress", (n / slides.length * 100) + "%");
  document.querySelector("#slide-label").textContent = n + " de " + slides.length + ". " + slides[currentSlide].alt;
}
controls.querySelector(".previous").addEventListener("click", () => changeSlide(-1));
controls.querySelector(".next").addEventListener("click", () => changeSlide(1));

// Galería. El visor utiliza los mismos enlaces de la cuadrícula y respeta el filtro activo.
const filters = document.querySelectorAll(".filters button");
const items = [...document.querySelectorAll(".media-grid a")];
const viewer = document.querySelector("#viewer");
const media = document.querySelector("#media");
const caption = document.querySelector("#caption");
let playlist = [];
let position = 0;

function isVideo(item) {
  return item.hasAttribute("data-duration");
}

filters.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  filters.forEach(other => other.setAttribute("aria-pressed", String(button === other)));
  items.forEach(item => {
    const type = isVideo(item) ? "video" : "photo";
    item.hidden = filter !== "all" && filter !== type;
  });
}));

function clearMedia() {
  const video = media.querySelector("video");
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  media.replaceChildren();
}

function showItem(index) {
  clearMedia();
  position = (index + playlist.length) % playlist.length;
  const link = playlist[position];
  const preview = link.querySelector("img");
  caption.textContent = preview.alt + " · " + (position + 1) + " / " + playlist.length;
  if (isVideo(link)) {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.poster = preview.src;
    video.setAttribute("aria-label", preview.alt);
    video.src = link.href;
    video.addEventListener("error", () => {
      if (!video.hasAttribute("src")) return;
      const fallback = document.createElement("a");
      fallback.href = link.href;
      fallback.textContent = "No se pudo reproducir el video. Abrir el archivo MP4.";
      media.replaceChildren(fallback);
    });
    media.append(video);
    // Si el navegador limita el inicio automático, siguen disponibles los controles.
    video.play().catch(() => {});
  } else {
    const photo = new Image();
    photo.alt = preview.alt;
    photo.src = link.href;
    media.append(photo);
  }
  if (!viewer.open) viewer.showModal();
}

document.querySelector("#live").addEventListener("click", () => {
  playlist = items.filter(isVideo);
  showItem(0);
});
items.forEach(item => item.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  playlist = items.filter(link => !link.hidden);
  showItem(playlist.indexOf(item));
}));
viewer.querySelector(".close").addEventListener("click", () => viewer.close());
viewer.querySelector(".previous").addEventListener("click", () => showItem(position - 1));
viewer.querySelector(".next").addEventListener("click", () => showItem(position + 1));
viewer.addEventListener("close", clearMedia);
viewer.addEventListener("click", event => {
  if (event.target === viewer || event.target === media) viewer.close();
});
viewer.addEventListener("keydown", event => {
  if (event.target.tagName === "VIDEO") return;
  if (event.key === "ArrowLeft") showItem(position - 1);
  if (event.key === "ArrowRight") showItem(position + 1);
});

// Cotización. Ningún dato se almacena en el sitio.
const form = document.querySelector("#quote");
const fields = form.elements;
const statusBox = document.querySelector("#quote-status");
const whatsapp = document.querySelector(".contact .phone").href;
const panama = { timeZone: "America/Panama" };

function localDate() {
  const parts = new Intl.DateTimeFormat("en", {
    ...panama, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  return ["year", "month", "day"].map(type => parts.find(p => p.type === type).value).join("-");
}
fields.fecha.min = localDate();
document.querySelector("#year").textContent = fields.fecha.min.slice(0, 4);

const rules = {
  nombre: value => value.length >= 2 && /\p{L}/u.test(value) ? "" : "Escribe tu nombre.",
  telefono: value => /^\+?\d[\d ().-]*\d$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ""))
    ? "" : "Escribe un teléfono de 7 a 15 dígitos.",
  evento: value => value ? "" : "Selecciona el tipo de evento.",
  fecha: value => {
    if (!value || fields.fecha.validity.badInput) return "Elige una fecha válida.";
    if (value < fields.fecha.min) return "La fecha debe ser hoy o posterior.";
    return "";
  },
  lugar: value => value.length >= 2 && /[\p{L}\d]/u.test(value) ? "" : "Indica dónde será el evento."
};

function validate(field) {
  const error = rules[field.name](field.value.trim());
  document.getElementById("error-" + field.name).textContent = error;
  if (error) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
  return !error;
}

document.querySelectorAll("[data-event]").forEach(link => link.addEventListener("click", () => {
  fields.evento.value = link.dataset.event;
  fields.evento.dispatchEvent(new Event("input", { bubbles: true }));
}));
form.addEventListener("input", event => {
  statusBox.replaceChildren();
  if (event.target.hasAttribute("aria-invalid")) validate(event.target);
});
form.addEventListener("submit", event => {
  event.preventDefault();
  fields.fecha.min = localDate();
  const invalid = Object.keys(rules).map(key => fields[key]).filter(field => !validate(field));
  if (invalid.length) {
    statusBox.textContent = "Revisa los campos marcados antes de continuar.";
    invalid[0].focus();
    return;
  }

  const date = new Intl.DateTimeFormat("es-PA", { dateStyle: "long", timeZone: "UTC" })
    .format(fields.fecha.valueAsDate);
  const details = fields.detalles.value.trim();
  const summary = [
    "¡Hola, Conjunto Juncal! Me gustaría solicitar una cotización.",
    "",
    "Nombre: " + fields.nombre.value.trim(),
    "Teléfono: " + fields.telefono.value.trim(),
    "Evento: " + fields.evento.value,
    "Fecha: " + date,
    "Lugar: " + fields.lugar.value.trim(),
    ...(details ? ["Detalles: " + details] : []),
    "",
    "¿Me confirman disponibilidad y precio? ¡Gracias!"
  ].join("\n");
  const url = whatsapp + "?text=" + encodeURIComponent(summary);

  const retry = document.createElement("a");
  retry.href = url;
  retry.target = "_blank";
  retry.rel = "noopener noreferrer";
  retry.textContent = "Abrir la cotización en WhatsApp";
  statusBox.replaceChildren("¿No se abrió la aplicación? ", retry);
  window.open(url, "_blank", "noopener,noreferrer");
});
