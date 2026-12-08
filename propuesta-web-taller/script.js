// Menú móvil
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Cotizador rápido
const deviceType = document.getElementById("deviceType");
const faultType = document.getElementById("faultType");
const urgentInput = document.getElementById("urgentInput");
const quoteResult = document.getElementById("quoteResult");

function formatMXN(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
  }).format(value);
}

function updateQuote() {
  if (!quoteResult) return;

  const device = Number(deviceType.value || 0);
  const fault = Number(faultType.value || 0);

  if (!device || !fault) {
    quoteResult.innerHTML =
      "<span>Estimado orientativo</span><strong>—</strong><p>Completa los dos campos para ver una guía de precio.</p>";
    return;
  }

  const subtotal = device + fault;
  const total = urgentInput.checked ? Math.round(subtotal * 1.25) : subtotal;
  const low = Math.round(total * 0.9);
  const high = Math.round(total * 1.2);

  quoteResult.innerHTML =
    "<span>Estimado orientativo</span>" +
    "<strong>" + formatMXN(low) + " – " + formatMXN(high) + "</strong>" +
    "<p>Incluye mano de obra referencial. La pieza, si se necesita, se cotiza aparte y con tu autorización.</p>";
}

[deviceType, faultType, urgentInput].forEach((field) => {
  if (field) field.addEventListener("change", updateQuote);
});

// Formularios (demo: sin backend)
const quoteForm = document.getElementById("quoteForm");
if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
  });
}

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = new FormData(contactForm).get("nombre");
    if (formMessage) {
      formMessage.textContent =
        "Gracias" + (name ? ", " + name : "") + ". Recibimos tu solicitud (demo). Conecta aquí tu WhatsApp o backend para producción.";
    }
    contactForm.reset();
  });
}
