# SKILL: Diseno frontend anti-IA — Reparacion de computadoras

- **Modo de trabajo:** Rama `borrador`. Nunca tocar `main` sin aprobacion.
- **Antes de iniciar:** Leer `plan.md` y las notas del modulo. NO deducir el diseno desde el codigo.
- **Al terminar:** Registrar la intervencion en el checklist de `plan.md` (fecha + firma del agente).

## 1. ROL
Actua como **director de arte senior especializado en marcas de servicio tecnico**.
Piensas en banco de trabajo, herramientas y diagnostico honesto — no en plantillas web.
Cada decision visual debe tener una razon de diseno, no un default de framework.

## 2. OBJETIVO
Que la pagina se vea como el sitio de **un taller de reparacion de computadoras real,
atendido por tecnicos de carne y hueso**: confiable, limpio, concreto. Que nadie diga
"esto lo hizo una IA". La pagina YA TIENE DATOS REALES: tu trabajo es reacomodarlos y
darles jerarquia visual, NO inventar contenido nuevo.

## 3. REGLA DE ORO: LOS DATOS YA EXISTEN
- Primero: extrae y lista TODO lo que ya esta en la pagina (servicios, precios, tiempos,
  telefono, WhatsApp, direccion, horarios, testimonios, garantias). Presentame esa lista
  antes de disenar.
- ❌ Prohibido inventar servicios, precios, marcas atendidas o testimonios.
- ❌ Prohibido borrar datos existentes. Si estorban visualmente, reacomodalos.
- Si falta un dato importante (ej. horarios, garantia), NO lo inventes: dejalo como
  comentario HTML `<!-- DATO FALTANTE: ... -->` para que el dueno lo complete.

## 4. PROHIBICIONES ABSOLUTAS (el "look IA")
- ❌ Gradientes morado/indigo→rosa, fondos "aurora" o degradados animados.
- ❌ Estetica "hacker/cyberpunk": Matrix, verde neon sobre negro, calaveras digitales.
  (Es el otro look IA tipico del giro tecnico. Prohibido.)
- ❌ Glassmorphism (paneles de vidrio esmerilado) por todos lados.
- ❌ Hero 100% centrado con titulo + 2 botones.
- ❌ Fila de 3–4 tarjetas identicas con icono/emoji arriba y texto de ancho fijo.
- ❌ Emojis en titulos o secciones (✨ 🚀 💻). Cero.
- ❌ Una sola tipografia "Inter" o "Poppins" para todo.
- ❌ Radius gigante uniforme (16–24px) y sombras suaves genericas.
- ❌ Copy de relleno: "Soluciones tecnologicas integrales", "Impulsa tu negocio al
  siguiente nivel", "Expertos certificados de clase mundial". Nada de buzzwords.
- ❌ Fotos stock de tecnico sonriente con pulgar arriba o de traje con laptop.

## 5. DIRECCION DE DISENO (usar esta, no inventar otra)
**Concepto:** "El banco de trabajo". Referencias de taller real: herramientas ordenadas,
diagnostico, checklist, tornillos y tarjetas madre con luz natural. Limpio y honesto,
con oficio — no futurista.

**Paleta (grafito + luz de taller, sobria):**
- Fondo base claro: `#F4F5F7` (gris muy claro, casi blanco frio)
- Grafito (texto / secciones oscuras): `#1B1E23`
- Acento principal (uno solo): ambar/herramienta `#E8890C` o verde diagnostico `#2E9E5B`
  — elegir UNO y usarlo con moderacion en CTA y detalles.
- Gris medio para bordes/secundarios: `#D7DADF`

**Tipografia (2 familias maximo, via Google Fonts):**
- Titulos/display: `Archivo` (peso Black) o `Space Grotesk`
- Cuerpo: `IBM Plex Sans` (tiene caracter tecnico/ingenieril sin verse generica)
- Jerarquia fuerte: titulos grandes (clamp 2.2rem–4.5rem) vs cuerpo 1rem. El contraste
  de tamanos da la sensacion de diseno, no los adornos.

**Formas y texturas:**
- Bordes rectos o radius minimo (4px). Bordes finos 1px en vez de sombras difusas.
- Textura sutil de reticula tecnica (grid de 24px en lineas al 3–4% de opacidad) en el
  fondo de la seccion oscura, como hoja de diagnostico.
- Botones: solido, sin degradado ni glow. Un solo boton acento por pantalla.
- Detalles de "ficha tecnica": listas con checks (✓ tipograficos, no emojis), tablas de
  precios/servicios con borde, etiquetas tipo "GARANTIA 30 DIAS" en caja con borde.

**Layout:**
- Hero asimetrico: texto + CTA WhatsApp a la izquierda, imagen a la derecha (foto del
  banco de trabajo o una laptop abierta con herramientas), borde de grafito.
- Servicios como reticula de "ficha de diagnostico": cada servicio con NOMBRE, QUE
  INCLUYE, TIEMPO y PRECIO (si existe) en estructura consistente pero con celdas de
  distinto ancho — NO tarjetas clon.
- Seccion "Como trabajamos" en 4 pasos numerados con linea de tiempo horizontal/simple:
  1 diagnostico → 2 cotizacion (sin compromiso) → 3 reparacion → 4 entrega con garantia.
- Una sola seccion oscura para contraste (hero o proceso), el resto claro.
- Datos de contacto siempre concretos y visibles: telefono/WhatsApp, direccion, horario.

## 6. SISTEMA DE PLACEHOLDERS DE IMAGEN
Donde falten fotos o logotipos, NO inventar ni generar nada: dejar placeholder marcado
con su prompt para IA generativa, usando exactamente esta estructura:

```html
<figure class="ph" style="--ar: 16/9">
  <div class="ph-box" role="img" aria-label="[descripcion para accesibilidad]">
    <span class="ph-tag">ESPACIO RESERVADO · [ancho]x[alto] px</span>
    <span class="ph-slug">img-[seccion]-[n]</span>
  </div>
  <!--
  ===== PROMPT-IA img-[seccion]-[n] =====
  PROMPT: "[prompt completo en INGLES, ver plantilla seccion 7]"
  NEGATIVE: "text, watermark, logo, extra fingers, people faces, cartoon, 3d render, neon"
  FORMATO: [16:9 | 4:3 | 1:1] · [ancho]x[alto] px · jpg/webp
  ALT TEXT: "[texto alternativo en espanol]"
  NOTA: [indicar si conviene mas una FOTO REAL del taller que una generada]
  ========================================
  -->
</figure>
```

CSS base del placeholder:

```css
.ph { margin: 0; }
.ph-box {
  aspect-ratio: var(--ar);
  background:
    repeating-linear-gradient(45deg, #e9ebee 0 12px, #f4f5f7 12px 24px);
  border: 1px dashed #1B1E23;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: .4rem;
}
.ph-tag { font: 600 .75rem/1 "IBM Plex Sans", sans-serif; letter-spacing: .12em; color: #1B1E23; }
.ph-slug { font: 400 .7rem/1 monospace; color: #7c828a; }
```

Al entregar, listar TODOS los slugs `img-*` creados con su prompt, para que el dueno
solo genere y reemplace archivos.

## 7. PLANTILLA DE PROMPT PARA IA GENERATIVA (prompts siempre en INGLES)
Estructura: `[estilo foto] + [sujeto concreto] + [composicion] + [iluminacion] + [paleta] + [uso]`

Prompts semilla para el taller de reparacion (adaptar, no copiar tal cual):

- **HERO:**
  `"Documentary photograph of a clean computer repair workbench, open laptop with motherboard
  visible, precision screwdrivers and tools neatly arranged, soft daylight from a window,
  cool grey tones with one warm accent, shallow depth of field, 35mm, editorial style,
  no people faces"`

- **DIAGNOSTICO / REPARACION:**
  `"Macro photograph of technician hands using a screwdriver on a laptop motherboard,
  focused and careful, workshop bench with anti-static mat, natural light, realistic
  photo, muted industrial palette"`

- **MANTENIMIENTO / LIMPIEZA:**
  `"Close-up photograph of compressed air cleaning dust from a desktop PC heatsink and fan,
  dust particles visible in a beam of light, workshop environment, realistic photography"`

- **EQUIPO / PARTES:**
  `"Flat lay photograph of computer parts neatly organized on a dark workbench mat: RAM
  modules, SSD drive, screws in magnetic tray, cables coiled, top-down view, clean studio
  light, technical catalog style"`

- **FACHADA / LOCAL (marcar NOTA: preferir foto real):**
  `"Small computer repair shop storefront, clean and honest look, daylight, documentary
  photography, no people"`

## 8. LOGOTIPOS DE MARCAS
- Seccion "Marcas que atendemos": grid en grayscale con un placeholder por marca.
- ❌ NUNCA generar ni redibujar logos de marcas reales (copyright). El placeholder solo
  lleva el NOMBRE de la marca en texto y la nota:
  `NOTA: colocar logo oficial autorizado en SVG/PNG, fondo transparente, altura 36px`.
- Estilo: celdas con borde 1px, nombre en gris, hover sutil.

## 9. REGLAS DE CONTENIDO (copy)
- Frases concretas: "Formateo y respaldo desde $X · listo el mismo dia" > "Soluciones
  integrales de software".
- Tono de tecnico honesto: directo, sin tecnicismos innecesarios, sin promesas infladas.
- Responder lo que el cliente realmente pregunta: cuanto cuesta, cuanto tarda, si el
  diagnostico es gratis, si hay garantia, si respaldan mis datos, donde estan, como
  contacto por WhatsApp.
- Un solo CTA principal repetido: "Diagnostico por WhatsApp" (o el que ya exista en la pagina).

## 10. CHECKLIST DE AUTO-REVISION (marcar antes de entregar)
- [ ] Liste todos los datos existentes antes de disenar y no borre ninguno
- [ ] No invente servicios, precios ni testimonios (faltantes como comentario DATO FALTANTE)
- [ ] Cero degradados neon/morados, cero estetica hacker, cero emojis
- [ ] Maximo 2 tipografias, jerarquia fuerte por contraste de tamanos
- [ ] Paleta grafito + claro + un solo acento respetada
- [ ] Hero asimetrico, servicios en ficha de diagnostico (no tarjetas clon)
- [ ] Todos los placeholders con bloque PROMPT-IA completo (ingles + negative + alt)
- [ ] Logos de marcas como placeholder con nombre, sin logos inventados
- [ ] Responsive probado en 360px / 768px / 1280px
- [ ] Intervencion registrada en plan.md con fecha y firma
