/* =====================================================================
   AI PULSE · herramientas/generar-respaldo.js
   ---------------------------------------------------------------------
   Herramienta de DESARROLLO (no forma parte de la web publicada).
   Lee los cuatro archivos JSON de data/ y genera data/respaldo.js, una
   copia de los mismos datos en forma de variable de JavaScript.

   ¿Para qué sirve? Si se abre index.html con doble clic (file://), los
   navegadores bloquean las peticiones AJAX a archivos locales. En ese
   caso concreto, js/main.js usa esta copia para que la web se vea
   igualmente. En Live Server y GitHub Pages se usa SIEMPRE el JSON real.

   Uso (desde la carpeta del proyecto, con Node.js instalado):
       node herramientas/generar-respaldo.js
   Debe ejecutarse cada vez que se modifique un archivo de data/*.json
   para que el respaldo y los JSON permanezcan sincronizados.
   ===================================================================== */

"use strict";

const fs = require("fs");
const path = require("path");

// Carpeta data/ relativa a la ubicación de este script
const carpetaDatos = path.join(__dirname, "..", "data");
const conjuntos = ["noticias", "modelos", "timeline", "ubicaciones"];
const respaldo = {};

// Se lee y valida cada JSON: JSON.parse lanza un error si la sintaxis no es correcta
for (const nombre of conjuntos) {
  const texto = fs.readFileSync(path.join(carpetaDatos, nombre + ".json"), "utf8");
  respaldo[nombre] = JSON.parse(texto);
}

const cabecera = [
  "/* =====================================================================",
  "   AI PULSE · data/respaldo.js  (ARCHIVO GENERADO AUTOMÁTICAMENTE)",
  "   ---------------------------------------------------------------------",
  "   Copia de data/noticias.json, modelos.json, timeline.json y",
  "   ubicaciones.json generada con herramientas/generar-respaldo.js.",
  "   Solo se utiliza cuando la web se abre sin servidor (file://) y el",
  "   navegador bloquea AJAX. No editar a mano: modificar los JSON y",
  "   volver a ejecutar el generador.",
  "   Generado: " + new Date().toISOString(),
  "   ===================================================================== */",
  ""
].join("\n");

fs.writeFileSync(
  path.join(carpetaDatos, "respaldo.js"),
  cabecera + "window.AIPULSE_RESPALDO = " + JSON.stringify(respaldo, null, 2) + ";\n",
  "utf8"
);

console.log("data/respaldo.js generado con " + respaldo.noticias.noticias.length + " noticias.");
