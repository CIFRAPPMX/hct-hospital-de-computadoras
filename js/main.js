/* ==========================================================================
   Hospital de Computadoras Tepatitlán
   Interactividad del sitio — JavaScript vanilla, sin dependencias
   ========================================================================== */
(function () {
    "use strict";

    /* ----------------------------------------------------------------------
       Configuración
       IMPORTANTE: reemplaza este número por el WhatsApp real del negocio.
       Formato: 52 + 1 + 10 dígitos (México).
       ---------------------------------------------------------------------- */
    var WHATSAPP_NUMBER = "5213333333333";

    var prefersReducedMotion = function () {
        return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    };

    var $ = function (selector, scope) {
        return (scope || document).querySelector(selector);
    };

    var $$ = function (selector, scope) {
        return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
    };

    /* ----------------------------------------------------------------------
       Header con sombra al hacer scroll + botón "volver arriba"
       ---------------------------------------------------------------------- */
    var header = $(".site-header");
    var backToTop = $("[data-back-to-top]");

    var updateScrollUI = function () {
        var y = window.scrollY || window.pageYOffset || 0;
        if (header) {
            header.classList.toggle("is-scrolled", y > 8);
        }
        if (backToTop) {
            backToTop.classList.toggle("is-visible", y > 600);
        }
    };

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? "auto" : "smooth"
            });
        });
    }

    /* ----------------------------------------------------------------------
       Menú móvil accesible
       ---------------------------------------------------------------------- */
    var navToggle = $(".nav-toggle");
    var mainNav = $("#main-nav");

    var setNavOpen = function (open) {
        if (!navToggle || !mainNav) {
            return;
        }
        navToggle.setAttribute("aria-expanded", String(open));
        navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
        mainNav.classList.toggle("is-open", open);
        document.body.classList.toggle("nav-open", open);
    };

    if (navToggle && mainNav) {
        navToggle.addEventListener("click", function () {
            var isOpen = navToggle.getAttribute("aria-expanded") === "true";
            setNavOpen(!isOpen);
        });

        $$("#main-nav a").forEach(function (link) {
            link.addEventListener("click", function () {
                setNavOpen(false);
            });
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                setNavOpen(false);
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 960) {
                setNavOpen(false);
            }
        });
    }

    /* ----------------------------------------------------------------------
       Animaciones de entrada con IntersectionObserver
       ---------------------------------------------------------------------- */
    var revealItems = $$(".reveal");

    if (revealItems.length) {
        if ("IntersectionObserver" in window && !prefersReducedMotion()) {
            var observer = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            observer.unobserve(entry.target);
                        }
                    });
                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -40px 0px"
                }
            );

            revealItems.forEach(function (item) {
                observer.observe(item);
            });
        } else {
            revealItems.forEach(function (item) {
                item.classList.add("is-visible");
            });
        }
    }

    /* ----------------------------------------------------------------------
       Estado de apertura del taller (zona horaria de Tepatitlán)
       ---------------------------------------------------------------------- */
    var HOURS = {
        0: null, // Domingo
        1: [9 * 60, 19 * 60], // Lunes
        2: [9 * 60, 19 * 60], // Martes
        3: [9 * 60, 19 * 60], // Miércoles
        4: [9 * 60, 19 * 60], // Jueves
        5: [9 * 60, 19 * 60], // Viernes
        6: [10 * 60, 14 * 60] // Sábado
    };

    var DAY_NAMES = [
        "domingo",
        "lunes",
        "martes",
        "miércoles",
        "jueves",
        "viernes",
        "sábado"
    ];

    var DAY_SHORT = {
        Sun: 0,
        Mon: 1,
        Tue: 2,
        Wed: 3,
        Thu: 4,
        Fri: 5,
        Sat: 6
    };

    var formatTime = function (minutes) {
        var hours24 = Math.floor(minutes / 60) % 24;
        var mins = minutes % 60;
        var suffix = hours24 >= 12 ? "p. m." : "a. m.";
        var hours12 = hours24 % 12 || 12;
        return hours12 + ":" + String(mins).padStart(2, "0") + " " + suffix;
    };

    var getLocalTime = function () {
        var parts = new Intl.DateTimeFormat("en-US", {
            timeZone: "America/Mexico_City",
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }).formatToParts(new Date());

        var getPart = function (type) {
            var part = parts.find(function (item) {
                return item.type === type;
            });
            return part ? part.value : null;
        };

        var day = DAY_SHORT[getPart("weekday")];
        var hour = Number(getPart("hour"));
        var minute = Number(getPart("minute"));

        if (hour === 24) {
            hour = 0;
        }

        if (!Number.isInteger(day) || !Number.isInteger(hour) || !Number.isInteger(minute)) {
            return null;
        }

        return {
            day: day,
            minutes: hour * 60 + minute
        };
    };

    var getStatusText = function () {
        var now;

        try {
            now = getLocalTime();
        } catch (error) {
            return {
                open: false,
                short: "Consulta el horario",
                long: "Consulta nuestro horario de atención."
            };
        }

        if (!now) {
            return {
                open: false,
                short: "Consulta el horario",
                long: "Consulta nuestro horario de atención."
            };
        }

        var today = HOURS[now.day];

        if (today && now.minutes >= today[0] && now.minutes < today[1]) {
            return {
                open: true,
                short: "Abierto ahora",
                long: "Abierto ahora · cierra a las " + formatTime(today[1])
            };
        }

        for (var offset = 0; offset < 8; offset += 1) {
            var nextDay = (now.day + offset) % 7;
            var schedule = HOURS[nextDay];

            if (!schedule) {
                continue;
            }

            if (offset === 0 && now.minutes < schedule[0]) {
                return {
                    open: false,
                    short: "Cerrado ahora",
                    long: "Cerrado · abre hoy a las " + formatTime(schedule[0])
                };
            }

            if (offset > 0) {
                var dayLabel = offset === 1 ? "mañana" : "el " + DAY_NAMES[nextDay];
                return {
                    open: false,
                    short: "Cerrado ahora",
                    long: "Cerrado · abre " + dayLabel + " a las " + formatTime(schedule[0])
                };
            }
        }

        return {
            open: false,
            short: "Cerrado ahora",
            long: "Consulta nuestro horario de atención."
        };
    };

    var updateOpenStatus = function () {
        var status = getStatusText();

        $$("[data-open-status]").forEach(function (element) {
            element.classList.toggle("is-open", status.open);
            element.classList.toggle("is-closed", !status.open);

            var textElement = element.querySelector("[data-open-text]");
            if (textElement) {
                textElement.textContent =
                    element.getAttribute("data-open-format") === "short"
                        ? status.short
                        : status.long;
            }
        });
    };

    updateOpenStatus();
    window.setInterval(updateOpenStatus, 60 * 1000);

    /* ----------------------------------------------------------------------
       Cotizador: valida y arma el mensaje de WhatsApp
       ---------------------------------------------------------------------- */
    var quoteForm = $("#quote-form");
    var formError = $("#form-error");

    if (quoteForm) {
        quoteForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (formError) {
                formError.hidden = true;
                formError.textContent = "";
            }

            if (!quoteForm.checkValidity()) {
                quoteForm.reportValidity();
                return;
            }

            var data = new FormData(quoteForm);
            var name = String(data.get("name") || "").trim();
            var equipment = String(data.get("equipment") || "").trim();
            var service = String(data.get("service") || "").trim();
            var message = String(data.get("message") || "").trim();

            if (!name || !equipment || !service || message.length < 10) {
                if (formError) {
                    formError.textContent =
                        "Completa todos los campos. El mensaje debe tener al menos 10 caracteres.";
                    formError.hidden = false;
                }
                return;
            }

            var waText = [
                "Hola, soy " + name + ".",
                "",
                "Equipo: " + equipment,
                "Servicio: " + service,
                "",
                message
            ].join("\n");

            var url =
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                encodeURIComponent(waText);

            // Abre WhatsApp en una pestaña nueva sin perder esta página.
            var link = document.createElement("a");
            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            document.body.appendChild(link);
            link.click();
            link.remove();
        });
    }

    /* ----------------------------------------------------------------------
       Oculta el botón flotante mientras el cotizador está a la vista,
       para no tapar el botón de envío ni los campos del formulario.
       ---------------------------------------------------------------------- */
    var whatsappFloat = $(".whatsapp-float");

    if (quoteForm && whatsappFloat && "IntersectionObserver" in window) {
        var floatObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    whatsappFloat.classList.toggle("is-hidden", entry.isIntersecting);
                });
            },
            { threshold: 0.08 }
        );

        floatObserver.observe(quoteForm);
    }

    /* ----------------------------------------------------------------------
       Año dinámico del pie de página
       ---------------------------------------------------------------------- */
    var year = $("#year");
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }
})();
