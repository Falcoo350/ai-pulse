# Matriz de trazabilidad académica · AI PULSE

Relaciona cada funcionalidad con la técnica de la asignatura en la que se apoya. Las páginas indicadas son las **páginas del PDF** (no los números impresos en las diapositivas) y se han comprobado sobre los archivos de la asignatura.

Leyenda de la columna «Nivel»:

- **Ejemplo**: la técnica aparece con código en el material de clase.
- **Concepto**: aparece explicada, pero sin código.
- **Complementaria**: no aparece en las diapositivas; se usa porque es necesaria o mejora la calidad, se documenta su motivo y puede explicarse en la defensa.

## 1. Requisitos del enunciado

| Requisito (EjercicioFinalIWI.pdf, p. 2-3) | Dónde se cumple |
|---|---|
| HTML5, CSS3 y JavaScript | 5 páginas HTML, 3 hojas CSS y 9 archivos JS propios |
| Logo y favicon personalizados | `img/branding/`, `favicon/` |
| Menú de navegación | Cabecera de todas las páginas (escritorio y menú móvil) |
| Carga dinámica de noticias desde JSON | `data/noticias.json` → `js/main.js` (`$.ajax`) → `js/noticias.js` |
| Noticias detalladas en una URL distinta del index | `noticia.html?id=n001` (`js/detalle.js`) |
| Diseño responsive para ordenador, tablet y móvil | `css/responsive.css` (6 puntos de ruptura) |
| Funcionamiento en distintos navegadores | Probado en Chrome 158 y Edge 159 (ver `docs/pruebas.md`) |
| Uso de jQuery y carga dinámica | Todos los eventos y la generación del DOM usan jQuery |
| Publicación en GitHub Pages | Ver `README.md`, apartado «Publicación» |
| Documentación PDF y entrega ZIP | `DOCWEB_…pdf` dentro de `EFIWI_….zip` |

## 2. HTML5 (02_IWI.pdf y 01_IWI.pdf)

| Funcionalidad | Técnica | Código | Documento | Página | Nivel |
|---|---|---|---|---|---|
| Estructura de cada página | Documento HTML5 | `<!DOCTYPE html>`, `<html lang="es">`, `<head>`, `<body>` | 02_IWI.pdf | 7 | Ejemplo |
| Metadatos y adaptación a pantallas | Metaetiquetas | `charset`, `description`, `keywords`, `author`, `viewport` | 02_IWI.pdf | 12-14 | Ejemplo |
| Favicon | `<link rel="icon">` | `favicon/favicon.ico`, PNG y SVG | 02_IWI.pdf | 15-17 | Ejemplo |
| Estructura semántica | Etiquetas semánticas | `header`, `nav`, `main`, `article`, `section`, `aside`, `footer` | 02_IWI.pdf | 6-8, 20 | Ejemplo |
| Titulares jerárquicos | Encabezados | `h1`-`h3` (un único `h1` por página) | 02_IWI.pdf | 21 | Ejemplo |
| Contenedores genéricos | `div`, `span` | Tarjetas y etiquetas | 02_IWI.pdf | 23 | Ejemplo |
| Comentarios | `<!-- -->` | Todos los HTML | 02_IWI.pdf | 25 | Ejemplo |
| Enlaces, anclas y nueva pestaña | `<a href>`, `#ancla`, `target="_blank"` | Menú, fuentes originales, `#explorador` | 02_IWI.pdf | 26 | Ejemplo |
| Imágenes accesibles y diferidas | `<img src alt width height loading="lazy">` | Tarjetas de noticia | 02_IWI.pdf | 27-28 | Ejemplo |
| Listas | `ul`, `ol`, `dl` | Menús, puntos clave, ficha de verificación (`dl`) | 02_IWI.pdf | 32-35 | Ejemplo |
| Tabla de datos | `table`, `caption`, `thead`, `tbody`, `th`, `td` | Model Tracker | 02_IWI.pdf | 36 | Ejemplo |
| Formulario | `form`, `label`, `input`, `select`, `textarea`, `checkbox` | `contacto.html` | 05_IWI.pdf | 5-8 | Ejemplo |
| Buscador que envía ?q= a la portada | `form method="get"` (los datos viajan en la URL) | Cabecera | 05_IWI.pdf | 5 | Ejemplo |
| Accesibilidad | Atributos ARIA (`aria-label`, `aria-expanded`, `aria-live`), enlace «Saltar al contenido» | Todas las páginas | 01_IWI.pdf | 26 | Concepto |
| Imagen semántica con pie | `figure`, `figcaption`, `time` | `noticia.html` | — | — | Complementaria (HTML5 semántico) |

## 3. CSS3 (02_IWI_2.pdf)

| Funcionalidad | Técnica | Código | Documento | Página | Nivel |
|---|---|---|---|---|---|
| Hojas externas separadas | `<link rel="stylesheet">` | `style.css`, `componentes.css`, `responsive.css` | 02_IWI_2.pdf | 7 | Ejemplo |
| Selectores | Elemento, clase, id, combinados, atributo | `.tarjeta__titulo a`, `[data-tipo="preprint"]` | 02_IWI_2.pdf | 8-9 | Ejemplo |
| Comentarios CSS | `/* */` | Todos los CSS | 02_IWI_2.pdf | 10 | Ejemplo |
| Cascada y orden de carga | Prioridades | responsive.css se carga el último | 02_IWI_2.pdf | 11 | Ejemplo |
| Paleta de marca | Colores hexadecimales y `rgba()` | `#080B12`, `rgba(0, 229, 255, 0.25)` | 02_IWI_2.pdf | 14-16 | Ejemplo |
| Microinteracciones | `transition`, `transform: translateY()` en `:hover` | Botones y tarjetas | 02_IWI_2.pdf | 16 | Ejemplo |
| Fondos | `background`, `background-color`, `background-size` | Bandas alternas, esqueletos de carga | 02_IWI_2.pdf | 17-18 | Ejemplo |
| Bordes y modelo de caja | `border`, `padding`, `margin`, `box-sizing` | Todos los componentes | 02_IWI_2.pdf | 20-24 | Ejemplo |
| Texto | `text-transform`, `letter-spacing`, `line-height` | Antetítulos y cuerpo | 02_IWI_2.pdf | 26-28 | Ejemplo |
| Tipografía | Familias genéricas, `font-weight`, `font-size` | Sistema tipográfico | 02_IWI_2.pdf | 29-31 | Ejemplo |
| Fuentes de Google | `<link>` a Google Fonts + `font-family` | Source Serif 4, IBM Plex Sans | 02_IWI_2.pdf | 32-36 | Ejemplo |
| Fuente de iconos | Material Symbols | Clase `.icono` | 02_IWI_2.pdf | 37-39 | Ejemplo |
| Estados de enlace | `:hover`, `:active` | Menú y titulares | 02_IWI_2.pdf | 42-43 | Ejemplo |
| Listas y tablas | `list-style`, `border-collapse` | Listas, tabla del tracker | 02_IWI_2.pdf | 45-46 | Ejemplo |
| Gráficos vectoriales | SVG en `<img>` | Logotipo, ilustraciones, marcadores | 02_IWI_2.pdf | 48-50 | Ejemplo |
| Disposición en línea/bloque | `display: inline-flex`, `block` | Botones y etiquetas | 02_IWI_2.pdf | 54 | Ejemplo |
| Composición editorial | **CSS Grid** (`grid-template-columns`, `grid-column: span 8`) | Portada 8/4, destacadas 5/4/3, pie | 02_IWI_2.pdf | 55 | Concepto |
| Alineación de componentes | **Flexbox** (`display: flex`, `justify-content`, `gap`) | Cabecera, tarjetas, menú | 02_IWI_2.pdf | 56 | Concepto |
| Diseño responsive | **Media queries** `max-width` / `min-width` | 1600, 1200, 1024, 768, 480 y 360 px | 02_IWI_2.pdf | 58-60 | Ejemplo |
| Estilos de impresión | `@media print` | Imprimir una noticia | 02_IWI_2.pdf | 59 | Concepto |
| Tema claro/oscuro | Variables CSS (`--fondo`, `var()`) | `:root` y `[data-tema="claro"]` | — | — | Complementaria: permite cambiar toda la paleta con un atributo |
| Animaciones | `@keyframes` y `animation` | Esqueletos de carga e icono de «Actualizar» | — | — | Complementaria (CSS3); se detienen con `prefers-reduced-motion` |
| Imágenes recortadas sin deformar | `object-fit`, `aspect-ratio` | Tarjetas | — | — | Complementaria |
| Cabecera fija | `position: sticky` | Cabecera y ficha lateral | — | — | Complementaria |
| Carrusel de portada | Flexbox, `overflow: hidden`, `transform: translateX()` con `transition`, `touch-action: pan-y` y `clip-path: inset()` (apertura del marco al bajar) | `index.html`, sección 18.3 de `css/componentes.css` | — | — | Complementaria |
| Contexto de apilamiento del mapa | `isolation: isolate` | Evita que las capas de Leaflet (z-index 400-1000) tapen la cabecera fija | — | — | Complementaria |
| Lámina de las ilustraciones | Selector de atributo `img[src*="img/noticias/"]` y variables CSS | Fondo distinto según la sección (beis sobre papel, blanco en las bandas) | — | — | Complementaria |

## 4. JavaScript (03_IWI.pdf)

| Funcionalidad | Técnica | Código | Documento | Página | Nivel |
|---|---|---|---|---|---|
| Scripts externos | `<script src>` | Final del `body` | 03_IWI.pdf | 4 | Ejemplo |
| Mensajes de depuración | `console.log`, comentarios | `main.js` (peticiones AJAX) | 03_IWI.pdf | 15 | Ejemplo |
| Variables | `var`, `let`, `const` | Todos los JS | 03_IWI.pdf | 17-22 | Ejemplo |
| Datos estructurados | Arrays y objetos | `estado`, `REGLAS`, `marcadores` | 03_IWI.pdf | 24-27 | Ejemplo |
| Decisiones | `if`/`else`, ternario, `switch` | `filtrarNoticias()` usa `switch` para ordenar | 03_IWI.pdf | 29-33 | Ejemplo |
| Recorridos | `for`, `while`, `for-in` | `filtros.js`, `pintarFuentes()` (for-in) | 03_IWI.pdf | 35-41 | Ejemplo |
| Funciones con parámetros | Declaración de funciones | Todas las funciones documentadas | 03_IWI.pdf | 44-46 | Ejemplo |
| Eventos | Oyentes de eventos | `click`, `input`, `change`, `submit`, `scroll`, `keydown` | 03_IWI.pdf | 49-51 | Ejemplo |
| Código asíncrono | Promesas / asincronía | Cola de peticiones en `cargarJSON()` | 03_IWI.pdf | 53-54 | Concepto |
| Temporizador | `setTimeout` | Animación del botón de guardar | 03_IWI.pdf | 54 | Ejemplo |
| Parámetro ?id= de la noticia | `URLSearchParams` | `AIPulse.obtenerParametro()` | 05_IWI.pdf | 5 (datos en la URL con GET) | Complementaria: lee el dato que el método GET coloca en la URL |
| Búsqueda sin tildes | `normalize("NFD")` y expresiones regulares | `AIPulse.normalizar()` | — | — | Complementaria |
| Conversión JSON ↔ texto | `JSON.parse`, `JSON.stringify` | `preferencias.js` | 05_IWI.pdf | 10-12 | Concepto |

## 5. jQuery y jQuery UI (04_IWI.pdf)

| Funcionalidad | Tecnología | Código | Documento | Página | Nivel |
|---|---|---|---|---|---|
| Inclusión de la biblioteca | jQuery 4.0.0 (copia local) | `<script src="libs/jquery/jquery-4.0.0.min.js">` | 04_IWI.pdf | 7-9 | Ejemplo |
| Carga dinámica de los JSON | jQuery | `$.ajax({ url, type, dataType, beforeSend, success, error, complete })` | 04_IWI.pdf | 11-12 | Ejemplo |
| Generación de listas desde datos | jQuery | `$.each()`, `.empty()`, `.append()` | 04_IWI.pdf | 12 | Ejemplo |
| Tamaño de las imágenes creadas | jQuery | `.attr({ width, height })` (no en el objeto de `$("<img>", {…})`, que los convierte en estilos en línea) | 04_IWI.pdf | 11, 15-16 (documentación enlazada) | Complementaria |
| Inicio al cargar el DOM | jQuery | `$(function () { … })` | 04_IWI.pdf | 17 | Ejemplo |
| Selección de elementos | jQuery | `$("#id")`, `$(".clase")`, `$("elemento")` | 04_IWI.pdf | 15 | Ejemplo |
| Interacción del usuario | jQuery | `.on("click", …)` (equivale a `.click()`) | 04_IWI.pdf | 18, 26 | Ejemplo |
| Efecto al pasar el ratón | jQuery | `.on("mouseenter")` / `.on("mouseleave")` en el logotipo | 04_IWI.pdf | 18 | Ejemplo |
| Carrusel de portada | jQuery | `.on("click")` en flechas y botones, `.on("keydown")` para ← →, `.on("pointerdown pointerup")` para el gesto de deslizar, `.css("transform")`, `.toggleClass()`, `.attr()` (`aria-hidden`, `tabindex`); `$(window).on("scroll resize")` solo abre el marco, con `requestAnimationFrame` | 04_IWI.pdf | — | Ampliación |
| Cambio de contenido | jQuery | `.html()` en los estados de error | 04_IWI.pdf | 18 | Ejemplo |
| Clases y estilos | jQuery | `.addClass()`, `.css()` (por ejemplo `.css("--cat", color)`) | 04_IWI.pdf | 27 | Ejemplo |
| API externa | jQuery | `$.ajax` a Hacker News con `data` y `timeout` | 04_IWI.pdf | 11-12 | Ejemplo |
| Preguntas frecuentes | jQuery UI | `$("#preguntas").accordion({ … })` | 04_IWI.pdf | 23 | Concepto (widget listado) |
| Mostrar, ocultar y animar | jQuery | `.slideToggle()`, `.fadeIn()`, `.fadeOut()`, `.toggleClass()`, `.animate()` | 04_IWI.pdf | 23 («ocultar y mostrar», «cambiar clases») y referencia enlazada en p. 16 | Concepto |
| Delegación de eventos | jQuery | `$(document).on("click", ".boton-guardar", …)` | 04_IWI.pdf | 16 (referencia de eventos), 26 | Concepto |
| Otros métodos de la API | jQuery | `.text()`, `.attr()`, `.data()`, `.val()`, `.prop()`, `.trigger()`, `.closest()`, `.find()`, `$.grep()` | 04_IWI.pdf | 11, 15-16 (enlaces a la documentación oficial y de w3schools) | Complementaria |

Nota técnica: jQuery 4 eliminó `$.trim()`. Se usa `String(valor).trim()`, de JavaScript estándar.

## 6. JSON, formularios y almacenamiento (05_IWI.pdf, 06_IWI.pdf)

| Funcionalidad | Técnica | Código | Documento | Página | Nivel |
|---|---|---|---|---|---|
| Datos editoriales | JSON con objetos, arrays, cadenas, números y booleanos | `data/*.json` | 05_IWI.pdf | 10-12 | Ejemplo |
| Uso de JSON con AJAX | Actualizar partes de la página sin recargarla | Todas las páginas | 05_IWI.pdf | 11 | Concepto |
| Formulario en el lado del cliente | Validación y actualización inmediata de la interfaz | `js/contacto.js` | 05_IWI.pdf | 4 | Concepto |
| Preferencias y «Mis noticias» | `localStorage` | `js/preferencias.js` | 06_IWI.pdf | 17, 21 | Concepto |
| Datos vulnerables a JavaScript | Validación de lo leído de `localStorage` | `AIPulse.guardadas.obtener()` | 06_IWI.pdf | 17 | Concepto |

## 7. Leaflet (UAX – IWI 2026.pdf)

| Funcionalidad | Tecnología | Código | Documento | Página | Nivel |
|---|---|---|---|---|---|
| Contenedor del mapa | Leaflet | `<div id="map">` | UAX – IWI 2026.pdf | 2 | Ejemplo |
| Mapa centrado | Leaflet | `L.map("map").setView([lat, lon], zoom)` | UAX – IWI 2026.pdf | 2 | Ejemplo |
| Cartografía y atribución | Leaflet | `L.tileLayer("https://tile.openstreetmap.org/…", { attribution })` | UAX – IWI 2026.pdf | 2 | Ejemplo |
| Marcadores desde un array de objetos | Leaflet | `forEach` + `L.marker([lat, lon]).addTo(map)` | UAX – IWI 2026.pdf | 3 | Ejemplo |
| Iconos propios por tipo | Leaflet | `L.Icon.extend({ options: { iconSize, iconAnchor, popupAnchor } })` | UAX – IWI 2026.pdf | 4-5 | Ejemplo |
| Ventanas emergentes | Leaflet | `bindPopup()`, `openPopup()` | UAX – IWI 2026.pdf | 5 | Ejemplo |
| Filtro por tipo | Leaflet | `addTo(map)` / `map.removeLayer()` | — | — | Complementaria (API oficial de Leaflet) |
| Aviso si fallan las teselas | Leaflet | evento `tileerror` | — | — | Complementaria |

## 8. Herramientas de desarrollo (00_IWI_Inicio.pdf)

| Uso | Herramienta | Documento | Página |
|---|---|---|---|
| Servidor local para probar AJAX | `python -m http.server 8000` | 00_IWI_Inicio.pdf | 5 |
| Servidor con recarga | Live Server de VS Code | 00_IWI_Inicio.pdf | 6-12 |
| Depuración en el navegador | Herramientas de desarrollo (Fuentes) | 04_IWI.pdf | 13 |

## 9. Tecnologías del temario no utilizadas

Angular y TypeScript (09_IWI.pdf), NiceGUI y Streamlit (08_IWI.pdf) aparecen en el temario, pero no se han incorporado: necesitan compilación o un servidor de Python, incompatibles con una web estática en GitHub Pages y con el enunciado (HTML5, CSS3, JavaScript, jQuery y JSON). Tampoco se usan Bootstrap ni ningún framework de maquetación.
