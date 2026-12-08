/* Hospital de Computadoras Tepatitlán — JS vanilla, sin dependencias */
(function () {
  "use strict";
  var WHATSAPP_NUMBER = "5213781074778";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header con borde al hacer scroll */
  var header = $(".site-header");
  var onScroll = function () { if (header) header.classList.toggle("is-scrolled", (window.scrollY || 0) > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Menú móvil */
  var toggle = $(".nav-toggle"), nav = $("#main-nav");
  var setNav = function (open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    nav.classList.toggle("is-open", open);
  };
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setNav(toggle.getAttribute("aria-expanded") !== "true"); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) { setNav(false); toggle.focus(); } });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (m) { if (m.matches) setNav(false); });
  }

  /* Entrada suave de bloques */
  var targets = $$(".sec-head, .feature, .svc__row, .lic__item, .flow li, .rig, .quote, .contact__info, .form-card, .faq");
  if ("IntersectionObserver" in window && !reduced) {
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var sibs = en.target.parentElement ? $$(":scope > .reveal", en.target.parentElement) : [];
        var i = Math.max(0, sibs.indexOf(en.target));
        en.target.style.transitionDelay = Math.min(i, 4) * 60 + "ms";
        en.target.classList.add("is-visible");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* Horario en vivo (America/Mexico_City) */
  var HOURS = { 0: null, 1: [540, 1140], 2: [540, 1140], 3: [540, 1140], 4: [540, 1140], 5: [540, 1140], 6: [600, 840] };
  var DAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  var fmt = function (m) { var h = Math.floor(m / 60) % 24, mm = m % 60, s = h >= 12 ? "p. m." : "a. m.", h12 = h % 12 || 12; return h12 + ":" + String(mm).padStart(2, "0") + " " + s; };
  var getNow = function () {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Mexico_City", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var g = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : null; };
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { day: map[g("weekday")], minutes: (Number(g("hour")) % 24) * 60 + Number(g("minute")) };
    } catch (e) { return null; }
  };
  var status = function () {
    var now = getNow();
    if (!now) return { open: null, short: "Consulta el horario", long: "Consulta nuestro horario." };
    var t = HOURS[now.day];
    if (t && now.minutes >= t[0] && now.minutes < t[1]) return { open: true, short: "Abierto · cierra " + fmt(t[1]), long: "Abierto ahora · cierra " + fmt(t[1]) };
    for (var o = 0; o < 8; o++) {
      var d = (now.day + o) % 7, s = HOURS[d];
      if (!s) continue;
      if (o === 0 && now.minutes < s[0]) return { open: false, short: "Cerrado · abre " + fmt(s[0]), long: "Cerrado · abre hoy " + fmt(s[0]) };
      if (o > 0) {
        var when = o === 1 ? "mañana" : "el " + DAYS[d];
        return { open: false, short: "Cerrado · abre " + when, long: "Cerrado · abre " + when + " " + fmt(s[0]) };
      }
    }
    return { open: null, short: "Consulta el horario", long: "Consulta nuestro horario." };
  };
  var paint = function () {
    var st = status();
    $$("[data-open-status]").forEach(function (el) {
      el.classList.toggle("is-open", st.open === true);
      el.classList.toggle("is-closed", st.open === false);
      var t = $("[data-open-text]", el);
      if (t) t.textContent = el.getAttribute("data-open-format") === "short" ? st.short : st.long;
    });
  };
  paint(); setInterval(paint, 60000);

  /* Cotizador → WhatsApp */
  var form = $("#quote-form"), err = $("#form-error");
  if (form) {
    var fields = $$("input, select, textarea", form);
    fields.forEach(function (f) {
      f.addEventListener("input", function () { if (f.checkValidity()) f.removeAttribute("aria-invalid"); });
      f.addEventListener("blur", function () { if (f.value && !f.checkValidity()) f.setAttribute("aria-invalid", "true"); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (err) { err.hidden = true; err.textContent = ""; }
      var bad = fields.filter(function (f) { return !f.checkValidity(); });
      fields.forEach(function (f) { f.toggleAttribute("aria-invalid", bad.indexOf(f) > -1); if (bad.indexOf(f) > -1) f.setAttribute("aria-invalid", "true"); });
      if (bad.length) {
        if (err) { err.textContent = "Completa todos los campos. El mensaje debe tener al menos 10 caracteres."; err.hidden = false; }
        bad[0].focus();
        return;
      }
      var fd = new FormData(form);
      var v = function (k) { return String(fd.get(k) || "").trim(); };
      var text = "Hola, soy " + v("name") + ".\n\nServicio: " + v("service") + "\n\n" + v("message");
      var a = document.createElement("a");
      a.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
      a.target = "_blank"; a.rel = "noopener noreferrer";
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  /* Ocultar botón flotante cuando el cotizador o el pie están a la vista */
  var float = $(".wa-float");
  if (float && "IntersectionObserver" in window) {
    var seen = new Set();
    var fio = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      float.classList.toggle("is-hidden", seen.size > 0);
    }, { threshold: 0.05 });
    [$(".form-card"), $(".cta")].forEach(function (el) { if (el) fio.observe(el); });
  }

  var y = $("#year"); if (y) y.textContent = String(new Date().getFullYear());
})();
