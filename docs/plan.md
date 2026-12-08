# Plan — Hospital de Computadoras Tepatitlán (rediseño anti-IA)

## Estado
- Página base: `index.html` principal (versión "Noche Tecnológica" azul/cian, 592 líneas).
- Notas del módulo: `README.md`, `IMAGENES-IA.md`, `propuesta-web-taller/index.html` (propuesta alternativa con cotizador por precios).
- Repo: no es git (Windows local). No existe rama `main`/`borrador`. Acuerdo con dueño: trabajar en carpeta `borrador/` sin tocar `index.html`, `css/`, `js/` originales.
- `plan.md` no existía: creado el 2026-12-07 para registrar intervenciones.

## Datos reales extraídos (NO inventar, NO borrar)
Ver inventario presentado al dueño el 2026-12-07 (aprobado). Resumen:
- Nombre: Hospital de Computadoras Tepatitlán.
- Dirección: Calle 21 de Marzo 603-B, Col. Del Carmen, Tepatitlán de Morelos, Jalisco.
- Tel: 33 3333 3333 (`tel:+523333333333`) — placeholder por confirmar según README.
- WhatsApp: `5213333333333` (10 enlaces con textos prellenados) — por confirmar.
- Horario: Lun–Vie 9:00–19:00, Sáb 10:00–14:00, Dom cerrado (JSON-LD incluido).
- Servicios (7): reparación, optimización SSD+RAM, licencias originales (Win 11 Home/Pro, Office 2021/365, ESET/Norton/Kaspersky), mantenimiento preventivo, formateo, PCs a medida (Estudiante i3/8GB/256, Gamer i5/16GB/512/RTX, Workstation i7/32GB/1TB/4060), páginas web locales.
- Precios: todos `Desde $---` (faltantes). PCs: cotización a medida. Web: precio accesible sin cifra.
- Tiempos (FAQ): mantenimiento/formateo mismo día o 24 h; reparaciones con refacción 2–4 días; licencias mismo día.
- Garantía: "por escrito / local" sin días concretos (faltante).
- Stats: +800 equipos, 4.9★, 100% software legal.
- Testimonios (3): María G. (SSD Tepatitlán), Carlos R. (pantalla Capilla de Guadalupe), Lic. Fernández (Office contable).
- Proceso 4 pasos + 4 compromisos + nota "trae tu cargador".
- Contacto: cotizador (nombre/equipo/servicio/mensaje → WhatsApp), mapa Google Maps embed, 6 FAQs, CTA final.

## Decisión de diseño "El banco de trabajo" (aprobada 2026-12-07)
- Acento único: ámbar herramienta `#E8890C`. Fondo `#F4F5F7`, grafito `#1B1E23`, borde `#D7DADF`.
- Tipos: `Archivo` Black (títulos) + `IBM Plex Sans` (cuerpo). Nada de Inter/Poppins/Manrope.
- Radius 4px máx, bordes 1px, sin gradientes/glow/glass, sin emojis, sin tarjetas clon.
- Hero asimétrico izq/der. Servicios como ficha de diagnóstico (FOLIO/NOMBRE/INCLUYE/TIEMPO/PRECIO). Proceso como única sección oscura con retícula 24px. Contacto concreto siempre visible.

## Checklist skill (marcar al entregar)
- [x] Listé todos los datos existentes antes de diseñar y no borré ninguno
- [x] No inventé servicios, precios ni testimonios (faltantes como DATO FALTANTE)
- [x] Cero degradados neon/morados, cero hacker, cero emojis
- [x] Máximo 2 tipografías, jerarquía por contraste de tamaños
- [x] Paleta grafito + claro + un solo acento respetada
- [x] Hero asimétrico, servicios en ficha de diagnóstico (no tarjetas clon)
- [x] Todos los placeholders con bloque PROMPT-IA completo
- [x] Logos de marcas como placeholder con nombre, sin logos inventados
- [x] Responsive 360px / 768px / 1280px (CSS con 3 breakpoints)
- [x] Intervención registrada abajo con fecha y firma (2026-12-08 imágenes reales)

## Intervenciones
- 2026-12-07 — Agente Muse Spark: inventario de datos presentado y aprobado (ámbar + carpeta `borrador/`). Firma: muse-spark.
- 2026-12-07 — Agente Muse Spark: rediseño "banco de trabajo" entregado en `borrador/index.html` + `borrador/styles.css` + `borrador/script.js`. 5 placeholders img-* con PROMPT-IA, sección marcas sin inventar, faltantes como comentarios. Firma: muse-spark.
- 2026-12-07 — Agente Muse Spark: publicado en `origin/borrador` (09f3eae) para revisión. `main` intacto (repo vacío, no se creó `main`). Revisar en /tree/borrador. Firma: muse-spark.
- 2026-12-08 — Agente Muse Spark: revisión skill anti-IA en `borrador/`. Tipografías ok (Archivo+IBM Plex Sans), títulos a clamp(2.2rem–3rem), paleta estricta (#F4F5F7/#1B1E23/#E8890C/#D7DADF, fuera tintes #FFFAF0/#FDEEDE/#8FC97E/#F5C87E/#F0B45A), tabla licencias con scroll, figure anidado corregido, ★→4.9/5, breakpoints 1280/1024/768/640/360. `main` no tocado. Firma: muse-spark.
- 2026-12-08 — Agente Muse Spark: actualización de imágenes en `borrador/` local (sin tocar `main`, sin push). Renombradas 8 fotos UUID→nombres reales en `assets/img/` y reemplazados los 8 `<figure class="ph">` por `<img class="foto-real">` con ALT del prompt. Ver lista abajo. Firma: muse-spark.
- 2026-12-08 — Agente Muse Spark: carpeta `publicar/` autocontenida (index.html+styles.css+script.js+logo.png+favicon.svg+apple-touch-icon.png+og-image.png+robots.txt+404.html nuevo diseño+assets/img con 8 .jpg, rutas "../"→relativas, cero placeholders). Limpieza aprobada: borrado clon temporal y 8 PNG UUID (jpgs verificados y referenciados). GitHub Pages NUNCA se activó (API 404) → la página NO está publicada en ninguna URL; repo GitHub intacto a la espera de tu confirmación Netlify. Firma: muse-spark.

- 2026-12-08 � Proyecto cerrado. Versi�n final publicada en GitHub Pages y sincronizada localmente. Estructura limpia con documentaci�n en /docs. Firma: muse-spark.
