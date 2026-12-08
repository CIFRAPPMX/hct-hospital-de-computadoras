# Hospital de Computadoras Tepatitlán — Sitio web

Sitio estático (HTML, CSS y JavaScript vanilla) para el taller de reparación y
armado de computadoras en Tepatitlán de Morelos, Jalisco. No necesita backend,
base de datos ni proceso de compilación: se puede publicar tal cual en GitHub
Pages, Netlify, Cloudflare Pages o cualquier hosting de archivos estáticos.

## Estructura

```text
.
├── index.html              Página principal
├── 404.html                Página de error personalizada
├── css/
│   └── styles.css          Todos los estilos (responsive, animaciones e impresión)
├── js/
│   └── main.js             Menú móvil, horario, cotizador, animaciones y año dinámico
├── logo.png                Logo original de la marca
├── favicon.svg             Favicon vectorial
├── apple-touch-icon.png    Icono para iOS (180 × 180)
├── og-image.png            Imagen para compartir en redes (1200 × 630)
├── robots.txt              Reglas para buscadores
├── .nojekyll               Evita el procesamiento de Jekyll en GitHub Pages
└── README.md
```

## Vista local

Al ser archivos estáticos, basta con abrir `index.html` en el navegador. Para
probar rutas y la página 404 como en producción, sirve la carpeta con cualquier
servidor local:

```powershell
# Opción 1: Python
python -m http.server 8000

# Opción 2: Node.js (si tienes npx)
npx serve .
```

Después abre `http://localhost:8000/`.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta a la raíz
   del repositorio (no dentro de una subcarpeta).
2. En el repositorio ve a **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`. Guarda los cambios.
5. GitHub Pages publicará el sitio en:
   - `https://usuario.github.io/` si el repositorio se llama
     `usuario.github.io`.
   - `https://usuario.github.io/nombre-del-repo/` para cualquier otro nombre.
6. La página `404.html` se usará automáticamente como error personalizado.

> El archivo `.nojekyll` ya está incluido. No borres los archivos ni carpetas
> que empiecen con punto o guion bajo.

### Si usas un dominio propio

En **Settings → Pages → Custom domain** configura el dominio y agrega el
archivo `CNAME` que GitHub te indique. Después actualiza las URLs absolutas del
sitio (ver checklist).

## Antes de publicar: reemplaza los placeholders

Estos datos son de ejemplo y **deben cambiarse por los reales**:

| Dato | Dónde cambiarlo |
| --- | --- |
| WhatsApp `5213333333333` | `js/main.js` (`WHATSAPP_NUMBER`) y todos los enlaces `https://wa.me/5213333333333` de `index.html` |
| Teléfono `33 3333 3333` / `+523333333333` | `index.html` (barra superior, contacto, footer y JSON-LD) |
| URL canónica `./` | `index.html`, etiqueta `<link rel="canonical">` |
| Imágenes para redes `og-image.png` y `twitter:image` | `index.html`: usa URLs absolutas, por ejemplo `https://tudominio.com/og-image.png` |
| `og:url` | Agrégalo en `index.html` con la URL definitiva |
| Dirección y horario | `index.html`, sección de contacto y JSON-LD |
| URL del sitemap | `robots.txt` (opcional, cuando exista `sitemap.xml`) |

### Página 404 en GitHub Pages

`404.html` detecta automáticamente la base cuando el sitio vive en
`usuario.github.io/nombre-del-repo/`. Si la detección no funciona (por ejemplo,
en un sitio de usuario con rutas anidadas), abre `404.html` y ajusta:

```js
// Sitio de proyecto: https://usuario.github.io/nombre-del-repo/
window.HCT_BASE = "/nombre-del-repo/";

// Sitio de usuario/organización o dominio propio en la raíz:
window.HCT_BASE = "/";
```

También funciona al abrir `404.html` directamente desde el disco (`file://`).

## Funcionalidad sin backend

- **Cotizador:** arma un mensaje con los datos del formulario y abre WhatsApp.
  No envía información a ningún servidor.
- **Horario:** calcula si el taller está abierto con la zona horaria
  `America/Mexico_City`.
- **Menú móvil:** accesible con teclado, cierra con `Escape` y bloquea el
  desplazamiento del fondo.
- **FAQ:** usa `<details>` nativo, sin dependencias.
- **Animaciones:** se activan con `IntersectionObserver` y respetan
  `prefers-reduced-motion`.
- **Año del footer:** se actualiza automáticamente.

## Notas técnicas

- Diseño "Expediente clínico": Bricolage Grotesque (títulos), Instrument Sans (texto) y JetBrains Mono (etiquetas), desde Google Fonts.
- Paleta basada en el logo: papel cálido `#F5F2EC`, tinta azul `#14213A` y rojo de la cruz `#C8343A` como único acento.
- Metadatos Open Graph, Twitter Card, favicon, `apple-touch-icon` y datos
  estructurados `ComputerStore` en JSON-LD.
- Sin cookies propias, analítica ni rastreadores. El mapa incrustado de Google
  Maps se rige por las políticas de Google.
- Los enlaces externos abren en una pestaña nueva con `rel="noopener"`.
- El botón flotante de WhatsApp se oculta cuando el cotizador está visible para
  no tapar el botón de envío.

## Mantenimiento rápido

- **Cambiar textos o servicios:** edita `index.html`.
- **Cambiar colores o espaciados:** edita las variables en `:root` al inicio de
  `css/styles.css`.
- **Cambiar el número de WhatsApp:** edítalo en `js/main.js` y en los enlaces
  directos de `index.html`.
- **Cambiar el logo:** reemplaza `logo.png` conservando el nombre, o actualiza
  las referencias en `index.html` y `404.html`.
