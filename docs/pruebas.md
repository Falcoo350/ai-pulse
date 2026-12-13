# Pruebas realizadas · AI PULSE

Fecha de ejecución: 13 de diciembre de 2026. Entorno: Windows 11, servidor local `python -m http.server` (00_IWI_Inicio.pdf, p. 5) y apertura directa del archivo (`file://`).

Las pruebas se repitieron completas tras el rediseño editorial minimalista (papel y tinta, titulares con serifa, un único color de acento, ilustraciones planas y franja de última hora sin movimiento automático).

Clasificación: **Superado** · **Fallido** · **No verificado** · **No aplicable**. Solo se marca como superado lo que se ha ejecutado de verdad. Los fallos detectados durante el desarrollo se corrigieron y se volvieron a probar; aparecen en el apartado 6.

## 1. Navegadores

| Navegador | Versión | Método | Resultado |
|---|---|---|---|
| Google Chrome | 158.0.8127.109 | Navegación manual, capturas y volcado del DOM generado (`--dump-dom`) de las 5 páginas | Superado |
| Microsoft Edge | 159.0.4402.55 | Volcado del DOM de las 5 páginas y captura de la portada | Superado: mismos elementos generados que en Chrome (94 tarjetas en portada, 10 filas en el tracker, 17 marcadores, 5 paneles de acordeón) |
| Navegador integrado de la aplicación de desarrollo (Chromium) | — | Pruebas interactivas: clics, teclado y simulación de errores | Superado |
| Mozilla Firefox | — | No instalado en el equipo de pruebas | No verificado |
| Safari (macOS/iOS) | — | No disponible en Windows | No verificado |

No se declara compatibilidad con Firefox ni con Safari porque no se han probado. El código usa solo HTML, CSS y JavaScript estándar compatibles con las versiones actuales de esos navegadores, pero queda pendiente comprobarlo antes de la exposición.

## 2. Diseño responsive

Prueba automática: cada página se cargó en un `iframe` del ancho indicado y se comparó `scrollWidth` con el ancho disponible (desplazamiento horizontal involuntario).

| Página | 360 | 390 | 480 | 768 | 1024 | 1440 | 1920 |
|---|---|---|---|---|---|---|---|
| index.html | Superado | Superado | Superado | Superado | Superado | Superado | Superado |
| noticia.html?id=n001 | Superado | Superado | Superado | Superado | Superado | Superado | Superado |
| modelos.html | Superado | Superado | Superado | Superado | Superado | Superado | Superado |
| radar.html | Superado | Superado | Superado | Superado | Superado | Superado | Superado |
| contacto.html | Superado | Superado | Superado | Superado | Superado | Superado | Superado |

Revisión visual (capturas en `docs/capturas/`):

| Comprobación | Resultado |
|---|---|
| Menú móvil (botón, apertura con `slideToggle`, cierre con Escape) | Superado (390 px) |
| Tarjetas y escaparate de portada en móvil, tableta y escritorio | Superado (360, 390, 480, 768, 1024, 1440 y 1920 px, sin desbordamiento horizontal) |
| Carrusel de portada | Superado: el scroll vertical no cambia de noticia; sí cambian la flecha siguiente, el gesto horizontal (más de 50 px), las teclas ← → y los botones 1-2-3. Un gesto vertical no cambia de noticia. Las diapositivas ocultas tienen `aria-hidden` y sus enlaces salen del orden de tabulación |
| Mapa al desplazar la página | Superado: el mapa ya no se superpone a la cabecera fija |
| Tabla del Model Tracker convertida en tarjetas por debajo de 768 px | Superado |
| Mapa y listado de AI Radar en una columna en móvil | Superado |
| Página de detalle: herramientas de lectura en varias filas en móvil | Superado |
| Formularios a una columna en móvil | Superado |
| Botones táctiles de 36-44 px como mínimo | Superado (medidas definidas en CSS) |

## 3. Funcionalidad

| Área | Prueba | Resultado |
|---|---|---|
| JSON | `JSON.parse` de los 4 archivos con Node.js | Superado |
| JSON | Identificadores únicos, categorías y tipos válidos, campos obligatorios no vacíos, referencias cruzadas (modelos, cronología y ubicaciones → noticias) | Superado |
| AJAX | Carga de `noticias.json`, `modelos.json`, `timeline.json` y `ubicaciones.json` con `$.ajax` | Superado |
| AJAX | Apertura con doble clic (`file://`): se usa `data/respaldo.js` y se muestra el aviso | Superado (Chrome) |
| Portada | Franja de última hora, escaparate (tres noticias), destacadas, investigación, tracker, cifras del radar, cronología y fuentes generadas desde JSON | Superado |
| Explorador | Búsqueda sin distinguir tildes (`?q=regulación` → 3 resultados) | Superado |
| Explorador | Filtro por categoría desde la URL (`?cat=etica` → 3 resultados, chip activo) | Superado |
| Explorador | Chips, tipo de fuente, orden, vista lista/cuadrícula, «Mostrar más», restablecer | Superado |
| Detalle | `noticia.html?id=n008` genera el título de la pestaña, el cuerpo (4 párrafos), 3 relacionadas y las fuentes | Superado |
| Detalle | Identificador inexistente (`?id=n999`) → mensaje «La noticia solicitada no existe» | Superado |
| Detalle | Parámetro manipulado (`?id=<script>`) → se rechaza por formato y no se inserta código | Superado |
| Detalle | Modo enfoque, tamaño de texto A−/A+, barra de progreso, imprimir | Superado (salvo la impresión en papel, que no se probó) |
| Mis noticias | Guardar dos noticias, contador «2», panel con 2 elementos, persistencia en `localStorage`, quitar y vaciar | Superado |
| Tema | Cambio claro/oscuro guardado y aplicado al recargar | Superado |
| Model Tracker | 10 filas, filtros por tipo, casilla de pesos abiertos, búsqueda y ordenación por columnas | Superado |
| AI Timeline | 18 hitos agrupados por mes, despliegue con `slideToggle`, filtros y «Desplegar todo» | Superado |
| AI Radar | 17 marcadores con iconos propios, ventanas emergentes, leyenda con filtros, listado alternativo | Superado |
| API externa | Consulta real a Hacker News (8 resultados) y hora de la última consulta correcta | Superado |
| API externa | Fallo de red simulado (dominio inexistente): mensaje de error, se conservan los resultados anteriores y las noticias editoriales | Superado |
| Formulario | Envío vacío: 5 campos marcados en rojo con su mensaje | Superado |
| Formulario | Envío válido: resumen de demostración, sin enviar datos | Superado |
| Acordeón jQuery UI | 5 preguntas, una abierta por defecto | Superado |
| Consola | Sin errores de JavaScript en las 5 páginas tras las correcciones | Superado |
| Revisión de diseño automática | Detector de patrones genéricos de diseño (skill «impeccable») sobre las 5 páginas a 1280 px: de 60 hallazgos iniciales a 1 (espaciado poco variado en la portada, sin efecto en la lectura) | Superado con 1 aviso menor |
| Cifras de AI Radar en la portada | Frase generada desde `ubicaciones.json`: 17 ubicaciones, 7 países, 7 empresas y 8 centros e instituciones (valores comprobados en el DOM generado) | Superado |
| Franja de última hora | 6 titulares fijos, desplazables a mano, sin animación | Superado |

## 4. Accesibilidad y teclado

| Prueba | Resultado |
|---|---|
| El primer Tab muestra «Saltar al contenido principal» | Superado |
| Indicador de foco visible (`outline` sólido) en botones y enlaces | Superado |
| Panel «Mis noticias»: el foco entra al abrir, Escape lo cierra y el foco vuelve al botón | Superado (tras la corrección 6.6) |
| Textos alternativos en todas las imágenes de noticias (`altImagen`) | Superado (comprobado en el JSON) |
| Zonas `aria-live` para resultados, estado de la API y errores del formulario | Superado (presentes en el HTML) |
| Prueba con lector de pantalla | No verificado |
| Medición formal del contraste de color (WCAG) | No verificado; los colores se eligieron con contraste alto en ambos temas |

## 5. Enlaces, recursos y seguridad

| Prueba | Resultado |
|---|---|
| Rutas internas (`src`/`href` de los HTML e imágenes y marcadores referenciados en los JSON) | Superado: ninguna ruta rota |
| Rutas relativas compatibles con GitHub Pages bajo `/nombre-del-repositorio/` | Superado (no hay rutas que empiecen por `/`) |
| 48 URL externas de los JSON | 46 responden 200. crick.ac.uk y lbl.gov devuelven 403 a clientes automáticos, pero se abren con normalidad en un navegador |
| Texto dinámico insertado con `.text()`; HTML de Leaflet escapado con `escaparHTML()` | Superado (revisión del código) |
| Enlaces externos con `rel="noopener noreferrer"` | Superado |
| Ausencia de claves, contraseñas o rastreadores | Superado (revisión del código) |
| Bibliotecas: jQuery 4.0.0 con hash SHA-256 idéntico al `integrity` de 04_IWI.pdf | Superado |

## 6. Errores detectados y corregidos durante las pruebas

1. **`$.trim is not a function`** en jQuery 4 (el método se eliminó en esa versión). Se sustituyó por `String(valor).trim()` en 4 archivos.
2. **Desbordamiento horizontal de la cabecera a 1440 px**: el botón de menú móvil se mostraba en escritorio por la especificidad de `.boton-icono`. Se corrigió con `.cabecera .boton-menu`.
3. **Iconos que aparecían como letras** («R.» en lugar del icono del radar): la mayúscula y el espaciado heredados rompían la ligadura de la fuente de iconos. Se añadió `text-transform: none` y `letter-spacing: normal` a `.icono`.
4. **Imágenes de tarjeta ampliadas al doble**: `height: 100%` no se resolvía sobre un contenedor con `aspect-ratio`. La imagen pasó a posicionarse en absoluto con `object-fit: cover`.
5. **Tarjetas laterales que se encogían o invadían la fila siguiente** (por `overflow: hidden` y `height: 100%` dentro de Flexbox). Se corrigió con `flex: 1 0 auto` y `height: auto`.
6. **Foco del panel «Mis noticias»**: el panel aún estaba oculto durante su transición y no admitía el foco. Se aplaza 360 ms.
7. **Nota de la tabla del tracker muy estrecha en móvil.** Se corrigió con `display: block` en el modo tarjetas.
8. **Imágenes con altura incorrecta (675 px).** La causa real era jQuery: al crear `$("<img>", { width: 1200, height: 675 })` usa los métodos `.width()` y `.height()` y deja esos valores como estilos en línea, que anulan el CSS. Ahora se asignan con `.attr({ width, height })` en los 6 puntos donde se crean imágenes.
9. **Hallazgos del detector de diseño:** antetítulos sobre los titulares, numeración decorativa, bloque de cifras grandes, barras de color laterales, textos de menos de 11 px, flechas en caracteres Unicode, líneas de más de 80 caracteres y una franja de titulares en movimiento continuo. Todos corregidos.
10. **El mapa pasaba por encima de la cabecera al desplazarse.** Las capas de Leaflet usan `z-index` de 400 a 1000 y competían con la cabecera fija (`z-index: 100`). Se resolvió con `isolation: isolate` en el contenedor del mapa, sin subir el `z-index` de la cabecera (habría tapado el panel «Mis noticias»).
11. **Escaparate lento y desacompasado.** La primera versión cambiaba de noticia según el scroll, con una pista de tres pantallas fija con `position: sticky`: bajar la página costaba y la ilustración y la ficha cambiaban a destiempo. Se rehízo como carrusel horizontal: el scroll solo baja la página y cada noticia se mueve con su ilustración en la misma diapositiva (`transform: translateX()`).
12. **La ilustración ampliada de una diapositiva tapaba la ficha de la vecina** durante el deslizamiento. Se corrigió con `overflow: hidden` en cada diapositiva.

## 7. Pendiente de comprobar

- Firefox y Safari.
- Live Server de VS Code. Se ha probado el servidor HTTP de Python, que sirve los archivos del mismo modo.
