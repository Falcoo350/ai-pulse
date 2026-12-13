# Guion para la exposición y defensa · AI PULSE

Duración orientativa: 8-10 minutos de demostración y 5 de preguntas. Conviene abrir la web publicada en GitHub Pages y tener a mano VS Code con el proyecto y las herramientas de desarrollo del navegador (F12).

## 1. Presentación (1 min)

- **Qué es:** AI PULSE es una plataforma de noticias sobre inteligencia artificial: «el pulso mundial de la IA».
- **Por qué esta temática:** la IA cambia cada semana; estudiantes, desarrolladores e investigadores necesitan una fuente en español, con noticias verificadas y enlazadas a su origen.
- **Qué necesidad cubre:** reúne en un solo sitio lanzamientos de modelos, investigación, empresas, regulación y herramientas, y distingue un anuncio corporativo de un preprint o de una fuente institucional.

## 2. Recorrido por la web (3 min)

1. **Portada:** barra con la fecha de la edición, logotipo propio, menú, franja de última hora (lista fija que se desplaza a mano) y un carrusel con las tres noticias principales: se cambia de noticia deslizando hacia los lados (gesto táctil o arrastre), con las flechas, con las teclas ← → o con los botones 1-2-3; el scroll vertical solo baja la página. Al llegar arriba, el marco se abre a todo el ancho (`clip-path` calculado con jQuery). Debajo, destacadas en composición asimétrica.
2. **Explorador:** escribir «gemini» o «regulación» (sin tilde también funciona), pulsar un chip y cambiar a la vista en lista. Señalar el contador de resultados.
3. **Detalle:** abrir una noticia y enseñar que la URL cambia a `noticia.html?id=n008`. Mostrar los puntos clave, la ficha de verificación, el enlace a la fuente original, el modo enfoque y el tamaño de letra.
4. **Mis noticias:** guardar una noticia, abrir el panel y recargar la página para demostrar que se conserva.
5. **Model Tracker y AI Timeline:** ordenar la tabla, filtrar «Voz» y desplegar un hito.
6. **AI Radar:** pulsar una empresa del listado; el mapa se centra y abre su ventana emergente.
7. **Contacto:** acordeón de jQuery UI y validación del formulario, que se presenta como demostración académica.
8. **Responsive:** en F12, modo dispositivo a 390 px: menú hamburguesa, tabla convertida en tarjetas.
9. **Modo claro/oscuro:** botón del sol en la barra superior.

## 3. Explicación técnica (3 min)

- **Cómo se relacionan los archivos:** el HTML es la estructura (plantillas con contenedores vacíos y comentados); el CSS, la presentación (`style.css` base, `componentes.css` y `responsive.css`); el JSON, los datos; jQuery, el comportamiento.
- **Carga dinámica (enseñar `js/main.js`, `AIPulse.cargarJSON`):** es la misma estructura de `$.ajax` vista en clase (04_IWI, p. 12): `url`, `type: "GET"`, `dataType: "json"`, `beforeSend`, `success`, `error` y `complete`. En `success` el JSON ya llega como objeto; `js/noticias.js` lo recorre con `$.each` y crea cada tarjeta con `$("<article>")`, `.text()` y `.append()`.
- **Cómo se abre una noticia:** cada tarjeta enlaza a `noticia.html?id=…`. `detalle.js` lee el `id` con `URLSearchParams`, valida su formato, busca la noticia en el array y rellena la plantilla. Con una sola página HTML se muestran las 17 noticias.
- **Eventos:** `.on("click")`, `"input"` (búsqueda mientras se escribe), `"change"` (selectores), `"submit"` (formulario), `"scroll"` (cabecera y botón de subir), `mouseenter`/`mouseleave` (logotipo). Todos modifican un objeto `estado` y llaman a una función que vuelve a dibujar.
- **Responsive:** Grid para la composición (8/4 columnas en la portada, 5/4/3 en destacadas) y Flexbox para alinear componentes; media queries en 1200, 1024, 768, 480 y 360 px, basadas en los rangos de 02_IWI_2, p. 60.
- **AI Radar:** `L.map("map").setView()`, `L.tileLayer` de OpenStreetMap con atribución, `L.Icon.extend` para los iconos propios y `bindPopup()`, igual que los ejemplos 1, 2c, 3b y 4 del PDF de Leaflet.
- **Actualización de noticias:** las editoriales se actualizan editando `data/noticias.json`, sin tocar el HTML. La sección «Pulso de la comunidad» consulta en directo la API pública de Hacker News, con botón «Actualizar», hora de la última consulta y gestión de errores; esos enlaces se marcan como no verificados.
- **Publicación:** repositorio en GitHub con `index.html` en la raíz y GitHub Pages activado desde la rama `main`. Todas las rutas son relativas, por eso funcionan bajo `/nombre-del-repositorio/`.

## 4. Dificultades y soluciones (1 min)

| Dificultad | Solución |
|---|---|
| jQuery 4 eliminó `$.trim()` y la web daba error | Leer el error en la consola y usar `String(valor).trim()` |
| Abrir `index.html` con doble clic bloquea AJAX | Respaldo local `data/respaldo.js` generado desde los mismos JSON, solo para `file://`, con aviso visible |
| Iconos que salían como letras | La mayúscula heredada rompía la ligadura de la fuente de iconos: `text-transform: none` |
| Imágenes ampliadas en las tarjetas | Imagen en posición absoluta con `object-fit: cover` |
| Comprobar que las noticias fueran reales | Solo se publicaron hechos confirmados en la fuente primaria; los rumores de agregadores se descartaron |

## 5. Milla extra

AI Radar (Leaflet), Model Tracker, AI Timeline, búsqueda sin tildes con resaltado, filtros combinados, modo claro/oscuro, modo enfoque, Mis noticias con `localStorage`, API externa de Hacker News, respaldo sin servidor, estados de carga y error, accesibilidad (teclado, ARIA, movimiento reducido) e impresión de noticias.

## 6. Preguntas previsibles de la profesora

**¿Dónde está jQuery y para qué lo usas?**
En `libs/jquery/jquery-4.0.0.min.js`, la versión oficial de clase. Lo uso para todas las peticiones AJAX, los eventos y la creación de elementos. Por ejemplo, en `noticias.js`, `actualizarExplorador()` vacía la rejilla con `.empty()` y añade las tarjetas con `.append()` y `.fadeIn()`.

**¿Qué pasa si añado una noticia al JSON?**
Aparece automáticamente en el explorador, en la página de detalle y, si se marca como `destacada` o `ultimaHora`, en la portada o en la franja. No hay que tocar el HTML. Solo hay que regenerar el respaldo (`node herramientas/generar-respaldo.js`) si se quiere usar la web sin servidor.

**¿Por qué no funciona AJAX al abrir el archivo con doble clic?**
Por seguridad, los navegadores tratan `file://` como un origen único y bloquean las peticiones a archivos locales. Por eso se usa Live Server, el servidor de Python o GitHub Pages; aun así, la web muestra los datos del respaldo y lo avisa.

**¿Cómo evitas inyectar código malicioso?**
El texto se inserta con `.text()`, nunca como HTML. Los enlaces externos se validan con `esUrlSegura()` (solo `http`/`https`). El `id` de la URL se valida con una expresión regular. Los datos de la API externa se validan campo a campo. En Leaflet, que exige HTML, se escapan los caracteres especiales.

**¿Qué diferencia hay entre `localStorage` y `sessionStorage`?**
`localStorage` sobrevive al cierre del navegador y `sessionStorage` desaparece al cerrar la pestaña (06_IWI, p. 17). Uso `localStorage` para que el tema y «Mis noticias» se recuerden. Ambos son accesibles desde JavaScript, por eso valido lo que leo.

**¿Cómo funciona el filtrado?**
`filtros.js` recibe el array de noticias y un objeto de criterios (categoría, texto, tipo y orden), recorre las noticias con un bucle `for`, descarta con `continue` las que no cumplen y ordena con `sort()` y un `switch`. No dibuja nada: devuelve un nuevo array.

**¿Por qué Grid en unos sitios y Flexbox en otros?**
Grid para composiciones en dos dimensiones (filas y columnas de la portada); Flexbox para alinear elementos en una dirección (cabecera, pie de tarjeta, botones).

**¿Las imágenes son reales?**
No: son ilustraciones vectoriales propias, y así se indica en cada pie de imagen. Se evitó presentar ilustraciones como fotografías de los hechos.
