/* =====================================================================
   AI PULSE · filtros.js
   ---------------------------------------------------------------------
   Lógica de búsqueda y filtrado de noticias ("Smart Search" y
   "Smart Filters"). Este archivo NO dibuja nada: solo recibe la lista
   de noticias y unos criterios, y devuelve la lista filtrada y
   ordenada. Así la misma lógica se puede reutilizar y probar por
   separado. La interfaz que lo usa está en js/noticias.js.

   Técnicas empleadas: funciones, objetos, arrays, bucles for,
   condicionales y comparaciones de texto (03_IWI.pdf, p. 13-47).
   ===================================================================== */

"use strict";

window.AIPulse = window.AIPulse || {};

(function (AIPulse) {

  /**
   * Normaliza un texto para comparar sin distinguir mayúsculas ni tildes:
   * "Ética" y "etica" se consideran iguales. Cada carácter se transforma
   * por separado para que el texto resultante tenga la MISMA longitud
   * que el original (necesario para resaltar coincidencias).
   * @param {string} texto Texto original.
   * @returns {string} Texto en minúsculas y sin diacríticos.
   */
  AIPulse.normalizar = function (texto) {
    var original = String(texto || "");
    var resultado = "";
    for (var i = 0; i < original.length; i++) {
      // normalize("NFD") separa la letra de su tilde; después se elimina la tilde
      var caracter = original.charAt(i).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      resultado += caracter.charAt(0) || original.charAt(i);
    }
    return resultado;
  };

  /**
   * Construye el texto en el que se busca para una noticia: titular,
   * subtítulo, fuente, nombre de la categoría y palabras clave.
   * @param {Object} noticia      Noticia del JSON.
   * @param {string} nombreCat    Nombre legible de su categoría.
   * @returns {string} Texto normalizado.
   */
  function textoBuscable(noticia, nombreCat) {
    return AIPulse.normalizar([
      noticia.titular,
      noticia.subtitulo,
      noticia.fuente,
      nombreCat,
      noticia.etiquetas.join(" ")
    ].join(" "));
  }

  /**
   * Filtra y ordena las noticias según los criterios recibidos.
   * @param {Object[]} noticias Array de noticias de noticias.json.
   * @param {Object} criterios  Objeto con las propiedades:
   *   - categoria {string} "todas", "ultima" (última hora) o id de categoría.
   *   - texto     {string} Palabras buscadas (todas deben aparecer).
   *   - tipo      {string} "todos" o id del tipo de fuente.
   *   - orden     {string} "recientes", "antiguas" o "alfabetico".
   * @param {Object[]} categorias Array de categorías (para buscar por su nombre).
   * @returns {Object[]} Nuevo array con las noticias que cumplen los criterios.
   */
  AIPulse.filtrarNoticias = function (noticias, criterios, categorias) {
    var resultado = [];
    // Se separa la búsqueda en palabras: "openai modelo" → ["openai", "modelo"]
    var palabras = AIPulse.normalizar(criterios.texto).split(/\s+/).filter(function (p) {
      return p.length > 0;
    });

    for (var i = 0; i < noticias.length; i++) {
      var noticia = noticias[i];

      // 1) Filtro por categoría o por "última hora"
      if (criterios.categoria === "ultima" && !noticia.ultimaHora) {
        continue;
      }
      if (criterios.categoria !== "todas" && criterios.categoria !== "ultima" &&
          noticia.categoria !== criterios.categoria) {
        continue;
      }

      // 2) Filtro por tipo de fuente
      if (criterios.tipo !== "todos" && noticia.tipoFuente !== criterios.tipo) {
        continue;
      }

      // 3) Búsqueda de texto: todas las palabras deben aparecer
      if (palabras.length > 0) {
        var categoria = AIPulse.buscarPorId(categorias, noticia.categoria);
        var texto = textoBuscable(noticia, categoria ? categoria.nombre : "");
        var coincide = true;
        for (var j = 0; j < palabras.length; j++) {
          if (texto.indexOf(palabras[j]) === -1) {
            coincide = false;
            break;
          }
        }
        if (!coincide) {
          continue;
        }
      }

      resultado.push(noticia);
    }

    // 4) Ordenación. Las fechas ISO (AAAA-MM-DD) se pueden comparar como texto.
    resultado.sort(function (a, b) {
      switch (criterios.orden) {
        case "antiguas":
          return a.fechaPublicacion.localeCompare(b.fechaPublicacion);
        case "alfabetico":
          return a.titular.localeCompare(b.titular, "es");
        default:   // "recientes"
          return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
      }
    });

    return resultado;
  };

  /**
   * Rellena un elemento con un texto resaltando con <mark> las palabras
   * buscadas. El texto se inserta con nodos de texto (nunca como HTML),
   * por lo que no hay riesgo de inyectar código.
   * @param {jQuery} $elemento Elemento destino (por ejemplo, el enlace del titular).
   * @param {string} texto     Texto completo.
   * @param {string} busqueda  Texto buscado por el usuario.
   * @returns {void}
   */
  AIPulse.resaltar = function ($elemento, texto, busqueda) {
    var palabras = AIPulse.normalizar(busqueda).split(/\s+/).filter(function (p) {
      return p.length > 1;   // No se resaltan letras sueltas
    });
    $elemento.empty();
    if (palabras.length === 0) {
      $elemento.text(texto);
      return;
    }

    var normal = AIPulse.normalizar(texto);
    // Array de booleanos: true en cada posición que forma parte de una coincidencia
    var marcado = [];
    for (var p = 0; p < palabras.length; p++) {
      var desde = normal.indexOf(palabras[p]);
      while (desde !== -1) {
        for (var k = desde; k < desde + palabras[p].length; k++) {
          marcado[k] = true;
        }
        desde = normal.indexOf(palabras[p], desde + palabras[p].length);
      }
    }

    // Se recorren los caracteres agrupando tramos marcados y no marcados
    var tramo = "";
    var estadoTramo = !!marcado[0];
    for (var i = 0; i <= texto.length; i++) {
      var actual = !!marcado[i];
      if (i === texto.length || actual !== estadoTramo) {
        if (tramo) {
          if (estadoTramo) {
            $elemento.append($("<mark>").text(tramo));
          } else {
            $elemento.append(document.createTextNode(tramo));
          }
        }
        tramo = "";
        estadoTramo = actual;
      }
      if (i < texto.length) {
        tramo += texto.charAt(i);
      }
    }
  };

})(window.AIPulse);
