/* Hospital de Computadoras — borrador banco de trabajo (JS vanilla, sin dependencias) */
(function () {
  "use strict";
  var WHATSAPP_NUMBER = "5213333333333";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var prefersReduced = function () { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; };

  var header = $(".site-header");
  var backToTop = $("[data-back-to-top]");
  var onScroll = function () {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("is-scrolled", y > 8);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (backToTop) backToTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" }); });

  var navToggle = $(".nav-toggle"), mainNav = $("#main-nav");
  var setNav = function (open) {
    if (!navToggle || !mainNav) return;
    navToggle.setAttribute("aria-expanded", String(open));
    mainNav.classList.toggle("is-open", open);
  };
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () { setNav(navToggle.getAttribute("aria-expanded") !== "true"); });
    $$("#main-nav a").forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  }

  var reveals = $$(".reveal");
  // Compat: si no hay .reveal en borrador, mostrar todo; si hay, observar
  var ioTargets = $$("section .container, .ficha, .pc, .testi");
  ioTargets.forEach(function (el) { el.classList.add("reveal"); });
  reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced()) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add("is-visible"); }); }

  var HOURS = { 0: null, 1: [540, 1140], 2: [540, 1140], 3: [540, 1140], 4: [540, 1140], 5: [540, 1140], 6: [600, 840] };
  var fmt = function (m) { var h = Math.floor(m / 60) % 24, mm = m % 60, s = h >= 12 ? "p. m." : "a. m.", h12 = h % 12 || 12; return h12 + ":" + String(mm).padStart(2, "0") + " " + s; };
  var getNow = function () {
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Mexico_City", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var g = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : null; };
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var d = map[g("weekday")], h = Number(g("hour")) % 24, mi = Number(g("minute"));
      return { day: d, minutes: h * 60 + mi };
    } catch (e) { return null; }
  };
  var status = function () {
    var now = getNow();
    if (!now) return { open: false, short: "Consulta el horario", long: "Consulta nuestro horario." };
    var t = HOURS[now.day];
    if (t && now.minutes >= t[0] && now.minutes < t[1]) return { open: true, short: "Abierto ahora", long: "Abierto ahora · cierra " + fmt(t[1]) };
    for (var o = 0; o < 8; o++) {
      var d = (now.day + o) % 7, s = HOURS[d];
      if (!s) continue;
      if (o === 0 && now.minutes < s[0]) return { open: false, short: "Cerrado ahora", long: "Cerrado · abre hoy " + fmt(s[0]) };
      if (o > 0) return { open: false, short: "Cerrado ahora", long: "Cerrado · abre " + (o === 1 ? "mañana " : "") + fmt(s[0]) };
    }
    return { open: false, short: "Cerrado ahora", long: "Consulta nuestro horario." };
  };
  var paint = function () {
    var st = status();
    $$("[data-open-status]").forEach(function (el) {
      el.classList.toggle("is-open", st.open); el.classList.toggle("is-closed", !st.open);
      var t = el.querySelector("[data-open-text]");
      if (t) t.textContent = el.getAttribute("data-open-format") === "short" ? st.short : st.long;
    });
  };
  paint(); setInterval(paint, 60000);

  var form = $("#quote-form"), err = $("#form-error");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (err) { err.hidden = true; err.textContent = ""; }
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var fd = new FormData(form);
    var n = String(fd.get("name") || "").trim(), eq = String(fd.get("equipment") || "").trim(), sv = String(fd.get("service") || "").trim(), ms = String(fd.get("message") || "").trim();
    if (!n || !eq || !sv || ms.length < 10) {
      if (err) { err.textContent = "Completa todos los campos. El mensaje debe tener al menos 10 caracteres."; err.hidden = false; }
      return;
    }
    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hola, soy " + n + ".\n\nEquipo: " + eq + "\nServicio: " + sv + "\n\n" + ms);
    var a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    document.body.appendChild(a); a.click(); a.remove();
  });

  var floats = $(".whatsapp-float");
  if (form && floats && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { es.forEach(function (en) { floats.classList.toggle("is-hidden", en.isIntersecting); }); }, { threshold: 0.08 }).observe(form);
  }
  var y = $("#year"); if (y) y.textContent = String(new Date().getFullYear());
})();
