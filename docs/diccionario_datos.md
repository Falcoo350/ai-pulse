# Diccionario de datos · AI PULSE

Los archivos JSON no admiten comentarios (añadirlos invalidaría su sintaxis), por lo que se documentan en este archivo. Todos se cargan con `$.ajax()` mediante la función `AIPulse.cargarJSON()` de `js/main.js` y se convierten automáticamente en objetos y arrays de JavaScript (`dataType: "json"`).

Convenciones comunes:

- Las fechas usan el formato ISO `AAAA-MM-DD` (texto). Se pueden comparar y ordenar como cadenas y se muestran en español con `AIPulse.formatearFecha()`.
- Los identificadores son cadenas cortas y únicas (`n001`, `m01`, `u01`).
- Las URL externas deben empezar por `https://`; el código las valida con `AIPulse.esUrlSegura()` antes de crear un enlace.
- Ningún campo contiene HTML: todo el texto se inserta en la página con `.text()`.

---

## 1. `data/noticias.json`

**Finalidad:** fuente principal del contenido editorial. Alimenta la portada (`js/noticias.js`), la página de detalle (`js/detalle.js`), el panel «Mis noticias» (`js/preferencias.js`), los colores de categoría de la cronología (`js/modelos.js`) y el listado de fuentes de `contacto.html` (`js/contacto.js`).

**Origen de la información:** publicaciones originales de cada organización, consultadas y verificadas el 13 de diciembre de 2026 (ver `docs/fuentes.md`). Los textos son resúmenes de redacción propia.

### 1.1 Objeto raíz

| Campo | Tipo | Descripción | Ejemplo |
|---|---|---|---|
| `edicion` | string (fecha) | Fecha de la edición editorial. Se muestra en la barra superior de todas las páginas. | `"2026-12-13"` |
| `descripcion` | string | Descripción del archivo. | — |
| `categorias` | array de objetos | Categorías disponibles (ver 1.2). | — |
| `tiposFuente` | array de objetos | Tipos de fuente admitidos (ver 1.3). | — |
| `noticias` | array de objetos | Lista de noticias (ver 1.4). | — |

### 1.2 Elemento de `categorias`

| Campo | Tipo | Valores admitidos | Uso en JavaScript/jQuery |
|---|---|---|---|
| `id` | string | `modelos`, `investigacion`, `empresas`, `etica`, `herramientas` | Valor de filtrado (`data-categoria` de los chips y `?cat=` de la URL). |
| `nombre` | string | Texto visible | Etiqueta de las tarjetas y chips. |
| `color` | string | Color hexadecimal `#RRGGBB` | Se asigna con `.css("--cat", color)` para colorear chips, etiquetas y la cronología. |

### 1.3 Elemento de `tiposFuente`

| Campo | Tipo | Valores admitidos | Descripción |
|---|---|---|---|
| `id` | string | `anuncio`, `investigacion`, `preprint`, `regulacion`, `contrastada`, `analisis` | Clasificación de la procedencia de la noticia. |
| `nombre` | string | Texto visible | Se muestra en las tarjetas y en el selector «Tipo de fuente» del explorador. |

Significado: `anuncio` = comunicado corporativo; `investigacion` = publicación científica de un laboratorio; `preprint` = artículo sin revisión por pares (por ejemplo, arXiv); `regulacion` = fuente institucional pública; `contrastada` = confirmada en dos o más fuentes; `analisis` = texto interpretativo de AI PULSE.

### 1.4 Elemento de `noticias`

| Campo | Tipo | Obligatorio | Descripción | Ejemplo |
|---|---|---|---|---|
| `id` | string | Sí | Identificador único con formato `n` + 3 cifras. Se usa en la URL de detalle y en «Mis noticias». | `"n001"` |
| `titular` | string | Sí | Titular completo. | `"OpenAI lanza GPT-6.3 Astra…"` |
| `subtitulo` | string | Sí | Resumen o entradilla. | — |
| `contenido` | array de string | Sí | Contenido desarrollado: cada elemento es un párrafo `<p>` de la página de detalle. | — |
| `puntosClave` | array de string | No | Lista de puntos clave del recuadro lateral. | — |
| `contexto` | string | No | Explicación adicional o aclaración sobre la fuente. | — |
| `categoria` | string | Sí | `id` de una categoría de 1.2. | `"modelos"` |
| `etiquetas` | array de string | Sí | Palabras clave para la búsqueda. | `["OpenAI", "Codex"]` |
| `fuente` | string | Sí | Organización o medio de origen. | `"OpenAI"` |
| `tipoFuente` | string | Sí | `id` de un tipo de 1.3. | `"anuncio"` |
| `urlFuente` | string (URL) | Sí | Enlace a la publicación original. | `"https://openai.com/index/…"` |
| `fuentesAdicionales` | array de objetos `{nombre, url}` | No | Otras fuentes de contraste o documentos relacionados. | — |
| `fechaPublicacion` | string (fecha) | Sí | Fecha de publicación original. Se usa para ordenar. | `"2026-12-11"` |
| `fechaVerificacion` | string (fecha) | Sí | Fecha en que AI PULSE comprobó la fuente. | `"2026-12-13"` |
| `imagen` | string (ruta relativa) | Sí | Ilustración de la noticia. | `"img/noticias/n001.svg"` |
| `altImagen` | string | Sí | Texto alternativo de la imagen (accesibilidad). | — |
| `creditoImagen` | string | Sí | Autoría o procedencia de la imagen; se muestra como pie de foto. | — |
| `destacada` | boolean | Sí | `true` si debe aparecer en la portada (principal, laterales o destacadas). | `true` |
| `ultimaHora` | boolean | Sí | `true` si aparece en la franja de última hora y en el filtro «Última hora». | `false` |

**Cómo añadir una noticia:** copiar un objeto del array `noticias`, cambiar su `id` por uno nuevo (`n018`) y sus textos, guardar una imagen en `img/noticias/` y ejecutar `node herramientas/generar-respaldo.js` para actualizar el respaldo local. No es necesario modificar ningún archivo HTML.

---

## 2. `data/modelos.json`

**Finalidad:** datos del Model Tracker (`modelos.html`, `js/modelos.js`) y del avance de la portada (`js/noticias.js`).

**Origen:** anuncios oficiales de cada organización. Las cifras son las comunicadas por la propia organización.

| Campo | Tipo | Descripción | Ejemplo |
|---|---|---|---|
| `actualizado` | string (fecha) | Fecha de actualización del archivo. | `"2026-12-13"` |
| `nota` | string | Aviso que se muestra como `<caption>` de la tabla. | — |
| `modelos` | array de objetos | Lista de modelos (campos siguientes). | — |
| `modelos[].id` | string | Identificador único (`m` + 2 cifras). | `"m01"` |
| `modelos[].nombre` | string | Nombre comercial del modelo. | `"GPT-6.3 Astra"` |
| `modelos[].organizacion` | string | Organización desarrolladora. | `"OpenAI"` |
| `modelos[].fechaLanzamiento` | string (fecha) | Fecha de lanzamiento o anuncio. | `"2026-12-11"` |
| `modelos[].tipo` | string | `lenguaje`, `voz`, `imagen`, `ciencia` o `embeddings`. Su nombre visible está en `AIPulse.TIPOS_MODELO`. | `"lenguaje"` |
| `modelos[].acceso` | string | Forma de acceso (API, aplicación, pesos…). | `"API y aplicación"` |
| `modelos[].pesosAbiertos` | boolean | `true` si los pesos están publicados. Lo usa la casilla «Solo modelos con pesos abiertos». | `false` |
| `modelos[].caracteristica` | string | Característica relevante. | — |
| `modelos[].dato` | string | Dato verificable, con su atribución. | `"67,3 % en Terminal-Bench 4.1 (según OpenAI)"` |
| `modelos[].url` | string (URL) | Fuente oficial. | — |
| `modelos[].noticia` | string | `id` de la noticia relacionada o cadena vacía. | `"n001"` |

---

## 3. `data/timeline.json`

**Finalidad:** AI Timeline (`modelos.html#timeline`) y cronología reciente de la portada.

| Campo | Tipo | Descripción | Ejemplo |
|---|---|---|---|
| `actualizado` | string (fecha) | Fecha de actualización. | — |
| `eventos` | array de objetos | Hitos de la cronología. | — |
| `eventos[].fecha` | string (fecha) | Fecha del hito. Se agrupa por mes con `AIPulse.mesAnio()`. | `"2026-12-05"` |
| `eventos[].titulo` | string | Título breve. | — |
| `eventos[].descripcion` | string | Descripción que se despliega con `slideToggle()`. | — |
| `eventos[].categoria` | string | `id` de categoría de `noticias.json` (define el color del punto). | `"etica"` |
| `eventos[].estado` | string | `realizado` o `previsto` (fechas futuras, se dibujan con borde discontinuo). | `"previsto"` |
| `eventos[].url` | string (URL) | Fuente oficial del hito. | — |
| `eventos[].noticia` | string | `id` de noticia relacionada o cadena vacía. | `"n004"` |

---

## 4. `data/ubicaciones.json`

**Finalidad:** AI Radar (`radar.html`, `js/mapa.js`) y cifras del acceso al radar en la portada.

**Origen de las coordenadas:** ubicaciones aproximadas de sedes, campus o recintos públicos. La de la Universidad Alfonso X el Sabio procede del ejemplo de Leaflet de clase (`UAX – IWI 2026.pdf`, p. 2).

| Campo | Tipo | Descripción | Ejemplo |
|---|---|---|---|
| `actualizado` | string (fecha) | Fecha de actualización. | — |
| `nota` | string | Aclaración sobre la precisión de las coordenadas. | — |
| `tipos` | array de objetos | Tipos de ubicación: `{id, nombre, icono}`. `icono` es la ruta del SVG del marcador. | `{"id": "empresa", "icono": "img/iconos/pin-empresa.svg"}` |
| `ubicaciones` | array de objetos | Puntos del mapa (campos siguientes). | — |
| `ubicaciones[].id` | string | Identificador único (`u` + 2 cifras). | `"u05"` |
| `ubicaciones[].nombre` | string | Nombre de la organización o evento. | `"Google DeepMind"` |
| `ubicaciones[].tipo` | string | `empresa`, `investigacion`, `institucion` o `evento`. | `"investigacion"` |
| `ubicaciones[].ciudad` | string | Ciudad y país entre paréntesis (el país se extrae para contar países). | `"Londres (Reino Unido)"` |
| `ubicaciones[].lat` | number | Latitud en grados decimales (−90 a 90). Se valida antes de crear el marcador. | `51.5333` |
| `ubicaciones[].lon` | number | Longitud en grados decimales (−180 a 180). | `-0.1259` |
| `ubicaciones[].descripcion` | string | Texto de la ventana emergente (`bindPopup`). | — |
| `ubicaciones[].noticia` | string | `id` de noticia relacionada o cadena vacía. | `"n008"` |
| `ubicaciones[].url` | string (URL) | Web oficial. | — |

---

## 5. `data/respaldo.js` (generado)

No es un JSON, sino un archivo JavaScript que contiene **los mismos datos** que los cuatro JSON en la variable global `window.AIPULSE_RESPALDO`. Lo genera `herramientas/generar-respaldo.js` y solo se usa cuando la web se abre con doble clic (`file://`), porque en ese caso los navegadores bloquean AJAX. En Live Server y GitHub Pages se usan siempre los JSON. No debe editarse a mano.

## 6. Datos guardados en el navegador (localStorage)

| Clave | Tipo de valor | Ejemplo | Archivo |
|---|---|---|---|
| `aipulse-tema` | string: `oscuro` o `claro` | `"claro"` | `js/preferencias.js` |
| `aipulse-guardadas` | texto JSON de un array de `id` de noticias | `"[\"n001\",\"n008\"]"` | `js/preferencias.js` |

No se guarda ningún dato personal. Los valores leídos se validan (formato `n` + 3 cifras) antes de usarse.
