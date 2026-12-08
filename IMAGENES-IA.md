# Guía de imágenes — Hospital de Computadoras Tepatitlán

Tu página ya funciona SIN fotos (muestra diseños automáticos).
Cuando quieras se verá aún más profesional con fotos reales o generadas por IA.

## Dónde van las fotos (nombres exactos)

Sube tus archivos a la carpeta `assets/img/` con estos nombres:

| Archivo | Dónde sale | Tamaño ideal |
|---|---|---|
| `hero-taller.jpg` | Foto grande del inicio (técnico reparando) | 1200 × 1300 px vertical |
| `serv-reparacion.jpg` | Tarjeta Reparación | 800 × 500 px |
| `serv-optimizacion.jpg` | Tarjeta Optimización SSD | 800 × 500 px |
| `serv-licencias.jpg` | Tarjeta Licencias originales | 800 × 500 px |
| `serv-mantenimiento.jpg` | Tarjeta Mantenimiento | 800 × 500 px |
| `serv-formateo.jpg` | Tarjeta Formateo | 800 × 500 px |
| `serv-pcs.jpg` | Tarjeta PCs armadas | 800 × 500 px |
| `taller-equipo.jpg` | Cuadro "Nuestro compromiso" | 800 × 450 px |
| `pc-estudiante.jpg` | PC Estudiante | 800 × 500 px |
| `pc-gamer.jpg` | PC Gamer (con luces RGB) | 800 × 500 px |
| `pc-workstation.jpg` | Workstation Pro | 800 × 500 px |

> Si falta alguna foto, la página muestra un fondo bonito automáticamente. No se rompe nada.

## Opción 1: usa tus fotos reales (recomendado)

1. Toma foto con buena luz del taller, tu mesa de trabajo, una laptop abierta.
2. Recorta cuadrada/vertical para la del inicio.
3. En tu computadora, renómbrala a `hero-taller.jpg` y arrástrala a `assets/img/`.
4. Sube a GitHub igual que los demás archivos.

## Opción 2: genera con IA gratis (Copilot / Bing / ChatGPT / Gemini)

Entra a Bing Image Creator (gratis), Copilot, o ChatGPT y pega estos prompts:

**1. Hero principal (`hero-taller.jpg`):**
> Foto realista de taller técnico mexicano moderno de noche, técnico con playera azul reparando una laptop abierta sobre mesa iluminada con luz azul y cian, herramientas ordenadas, estantes con componentes, ambiente profesional y limpio, estilo cinematográfico, alta calidad, vertical

**2. Reparación (`serv-reparacion.jpg`):**
> Close-up técnico reparando placa madre de laptop con destornillador de precisión, luz azul tecnológica, fondo oscuro desenfocado, foto profesional

**3. Optimización (`serv-optimizacion.jpg`):**
> Mano instalando disco SSD NVMe en laptop abierta, brillo azul cian, concepto de velocidad y actualización, fondo oscuro tecnológico

**4. Licencias (`serv-licencias.jpg`):**
> Laptop mostrando pantalla de Windows 11 y caja de Microsoft Office sobre escritorio moderno, holograma de escudo "100% Original", tonos azules, foto comercial limpia

**5. PC Gamer (`pc-gamer.jpg`):**
> PC gamer armada con vidrio templado y luces RGB azules y cian, cuarto oscuro, foto de producto profesional, alta definición

**6. Taller (`taller-equipo.jpg`):**
> Interior de taller de reparación de computadoras pequeño y ordenado en México, mostrador, repisas con laptops, luz cálida + acentos azules, acogedor y confiable

Descarga la imagen → renómbrala exactamente como la tabla → guárdala en `assets/img/`.

## Cómo subir a GitHub Pages (sin tecnicismos)

1. Entra a tu repositorio en github.com
2. Botón `Add file > Upload files`
3. Arrastra la carpeta `assets` completa + `index.html` + `css` + `js` ya actualizados
4. `Commit changes` → Ve a `Settings > Pages > Deploy from a branch > main / root`
5. Espera 1-2 min y abre tu link `usuario.github.io/tu-repo/`

## Qué cambiar antes de publicar (importante)

- WhatsApp `5213333333333` → tu número real. Está en `index.html` (busca 5213333333333, hay 10 veces) y en `js/main.js` línea 13.
- Teléfono `33 3333 3333` → tu teléfono.
- Precios `Desde $---` → pon tus precios en la sección Licencias.
- Testimonios → cambia nombres por clientes reales cuando tengas.
