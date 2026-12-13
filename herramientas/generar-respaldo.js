// Herramienta para el ordenador del desarrollador, no forma parte de la web: se ejecuta con node herramientas/generar-respaldo.js
// Junta los cuatro JSON en data/respaldo.js para que la web también funcione al abrirla con doble clic, sin servidor

// Modo estricto para detectar errores comunes
"use strict";

// Módulos de Node para leer y escribir archivos y para construir rutas
const fs = require("fs");
const path = require("path");

// Carpeta data, que está un nivel por encima de esta herramienta
const carpetaDatos = path.join(__dirname, "..", "data");
// Los cuatro archivos de datos que copiamos
const conjuntos = ["noticias", "modelos", "timeline", "ubicaciones"];
// Objeto donde se juntan todos
const respaldo = {};

// Leemos cada JSON como texto y lo convertimos en objeto
for (const nombre of conjuntos) {
  const texto = fs.readFileSync(path.join(carpetaDatos, nombre + ".json"), "utf8");
  respaldo[nombre] = JSON.parse(texto);
}

// Comentario que irá al principio del archivo generado
const cabecera = [
  "// Copia de los cuatro archivos JSON generada automáticamente por herramientas/generar-respaldo.js, no hay que editarla a mano",
  "// Solo se usa al abrir la web con doble clic, sin servidor, porque entonces el navegador bloquea las peticiones AJAX",
  "// Generado el " + new Date().toISOString(),
  ""
].join("\n");

// Escribimos data/respaldo.js: el comentario y una variable global con todos los datos
fs.writeFileSync(
  path.join(carpetaDatos, "respaldo.js"),
  cabecera + "window.AIPULSE_RESPALDO = " + JSON.stringify(respaldo, null, 2) + ";\n",
  "utf8"
);

// Mensaje final con el número de noticias copiadas
console.log("data/respaldo.js generado con " + respaldo.noticias.noticias.length + " noticias.");
