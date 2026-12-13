# AI PULSE · The Intelligence Behind Tomorrow

Plataforma web de noticias sobre inteligencia artificial. Proyecto final de **Ingeniería Web I**, Universidad Alfonso X el Sabio (curso 2026-27).

Construida solo con las tecnologías de la asignatura: **HTML5, CSS3 (Grid, Flexbox y media queries), JavaScript, jQuery 4.0.0, jQuery UI 1.14.2, AJAX, JSON y Leaflet 1.9.4**. No usa frameworks de maquetación ni backend.

## Funcionalidades

| Página | Contenido |
|---|---|
| `index.html` | Portada: franja de última hora, carrusel con las tres noticias principales (se desliza hacia los lados), destacadas, explorador con búsqueda y filtros, investigación, avance del Model Tracker, acceso a AI Radar, cronología, «Pulso de la comunidad» (API de Hacker News) y fuentes |
| `noticia.html?id=n001` | Detalle de cualquier noticia, en una URL distinta del index: puntos clave, contexto, fuentes originales, relacionadas, modo enfoque, tamaño de texto e impresión |
| `modelos.html` | Model Tracker (tabla filtrable y ordenable) y AI Timeline (cronología desplegable) |
| `radar.html` | AI Radar: mapa interactivo de Leaflet con iconos propios, ventanas emergentes, filtros y listado alternativo |
| `contacto.html` | Política editorial, fuentes consultadas, preguntas frecuentes (acordeón de jQuery UI) y formulario de demostración validado en el cliente |

En todas las páginas: menú adaptable, buscador, tema claro u oscuro y «Mis noticias» (guardadas en `localStorage`).

## Estructura

```text
AI-PULSE/
├── index.html, noticia.html, modelos.html, radar.html, contacto.html
├── README.md
├── css/         style.css (base) · componentes.css · responsive.css
├── js/          main.js (núcleo y AJAX) · preferencias.js · filtros.js · noticias.js
│                detalle.js · actualidad.js (API externa) · modelos.js · mapa.js · contacto.js
├── data/        noticias.json · modelos.json · timeline.json · ubicaciones.json
│                respaldo.js (copia generada para el modo sin servidor)
├── img/         branding/ (logotipo) · noticias/ (ilustraciones) · iconos/ (marcadores)
├── favicon/     favicon.ico, .svg y .png
├── libs/        jquery/ · jquery-ui/ · leaflet/ (copias oficiales con su licencia)
├── herramientas/generar-respaldo.js (herramienta de desarrollo)
└── docs/        diccionario_datos.md · fuentes.md · trazabilidad_academica.md
                 pruebas.md · guion_defensa.md · capturas/
```

## Cómo ejecutarla en local

Las noticias se cargan con AJAX, por lo que conviene servir la carpeta con un servidor web (00_IWI_Inicio.pdf):

- **Live Server (VS Code):** abrir la carpeta `AI-PULSE` y pulsar «Go Live».
- **Python:** desde la carpeta `AI-PULSE`, ejecutar `python -m http.server 8000` y abrir <http://localhost:8000>.

Si se abre `index.html` con doble clic (`file://`), los navegadores bloquean AJAX. En ese caso la web usa `data/respaldo.js` (los mismos datos) y muestra un aviso en la parte superior.

Necesitan Internet: el mapa (teselas de OpenStreetMap), las tipografías de Google Fonts y el «Pulso de la comunidad». Si no hay conexión, la web lo indica y el resto sigue funcionando.

## Cómo añadir o modificar noticias

1. Editar `data/noticias.json` (los campos están descritos en `docs/diccionario_datos.md`).
2. Añadir la imagen en `img/noticias/`.
3. Ejecutar `node herramientas/generar-respaldo.js` para sincronizar el respaldo local.

No hace falta tocar ningún HTML.

## Publicación en GitHub Pages

1. Crear un repositorio público en GitHub y subir el **contenido** de la carpeta `AI-PULSE` (con `index.html` en la raíz).
2. En el repositorio: *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`*.
3. Esperar a que GitHub publique la web y abrir `https://USUARIO.github.io/REPOSITORIO/`.

Todas las rutas son relativas, por lo que la web funciona dentro de `/REPOSITORIO/` sin cambios.

**URL pública:** consultar la documentación PDF de la entrega.

## Créditos y licencias

- Noticias: resúmenes propios de las publicaciones originales enlazadas en cada noticia (ver `docs/fuentes.md`).
- Logotipo, favicon, ilustraciones y marcadores: diseño original del proyecto. Las ilustraciones no son fotografías de los acontecimientos.
- jQuery y jQuery UI (licencia MIT), Leaflet (BSD-2-Clause), Material Symbols (Apache 2.0), Source Serif 4 e IBM Plex Sans (SIL OFL), cartografía © colaboradores de OpenStreetMap (ODbL).
