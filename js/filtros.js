// Búsqueda y filtros del explorador de noticias de la portada
// Aquí no se toca la página, solo se calcula qué noticias cumplen los criterios y en qué orden van

// Modo estricto para detectar errores comunes
"use strict";

// Reutilizamos el objeto global AIPulse o lo creamos si todavía no existe
window.AIPulse = window.AIPulse || {};

// Función que se ejecuta sola, recibe el objeto AIPulse
(function (AIPulse) {

  // Pasa un texto a minúsculas y le quita las tildes para que buscar ia encuentre también IA o ía
  AIPulse.normalizar = function (texto) {
    // Convertimos a texto por si nos llega un número o nada
    var original = String(texto || "");
    var resultado = "";
    // Recorremos el texto letra a letra para que el resultado tenga la misma longitud que el original
    for (var i = 0; i < original.length; i++) {

      // normalize separa la letra de su tilde y el reemplazo borra la tilde que queda suelta
      var caracter = original.charAt(i).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
      // Si al quitar la tilde no queda nada nos quedamos con la letra original
      resultado += caracter.charAt(0) || original.charAt(i);
    }
    return resultado;
  };

  // Junta en un solo texto todo lo que se puede buscar de una noticia: titular, subtítulo, fuente, categoría y etiquetas
  function textoBuscable(noticia, nombreCat) {
    return AIPulse.normalizar([
      noticia.titular,
      noticia.subtitulo,
      noticia.fuente,
      nombreCat,
      noticia.etiquetas.join(" ")
    ].join(" "));
  }

  // Devuelve las noticias que cumplen todos los criterios ya ordenadas
  AIPulse.filtrarNoticias = function (noticias, criterios, categorias) {
    var resultado = [];

    // Partimos el texto buscado en palabras y descartamos los huecos vacíos
    var palabras = AIPulse.normalizar(criterios.texto).split(/\s+/).filter(function (p) {
      return p.length > 0;
    });

    // Recorremos todas las noticias y vamos descartando las que no encajan
    for (var i = 0; i < noticias.length; i++) {
      var noticia = noticias[i];

      // Filtro de última hora: solo pasan las marcadas como ultimaHora
      if (criterios.categoria === "ultima" && !noticia.ultimaHora) {
        continue;
      }
      // Filtro de categoría: si se eligió una concreta la noticia tiene que ser de esa
      if (criterios.categoria !== "todas" && criterios.categoria !== "ultima" &&
          noticia.categoria !== criterios.categoria) {
        continue;
      }

      // Filtro por tipo de fuente, por ejemplo artículo científico o anuncio corporativo
      if (criterios.tipo !== "todos" && noticia.tipoFuente !== criterios.tipo) {
        continue;
      }

      // Filtro de texto: la noticia tiene que contener todas las palabras buscadas
      if (palabras.length > 0) {
        var categoria = AIPulse.buscarPorId(categorias, noticia.categoria);
        var texto = textoBuscable(noticia, categoria ? categoria.nombre : "");
        var coincide = true;
        // En cuanto falta una palabra dejamos de mirar y la noticia queda fuera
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

      // Si ha pasado todos los filtros la añadimos al resultado
      resultado.push(noticia);
    }

    // Ordenamos el resultado con sort y un switch según el orden elegido
    resultado.sort(function (a, b) {
      switch (criterios.orden) {
        // De la más antigua a la más reciente, las fechas en formato año mes día se pueden comparar como texto
        case "antiguas":
          return a.fechaPublicacion.localeCompare(b.fechaPublicacion);
        // Por orden alfabético del titular, teniendo en cuenta las reglas del español
        case "alfabetico":
          return a.titular.localeCompare(b.titular, "es");
        // Por defecto, de la más reciente a la más antigua
        default:
          return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
      }
    });

    return resultado;
  };

  // Escribe un texto dentro de un elemento resaltando con la etiqueta mark las palabras buscadas
  AIPulse.resaltar = function ($elemento, texto, busqueda) {
    // Solo resaltamos palabras de al menos dos letras para no marcar letras sueltas
    var palabras = AIPulse.normalizar(busqueda).split(/\s+/).filter(function (p) {
      return p.length > 1;
    });
    $elemento.empty();
    // Si no hay nada que resaltar escribimos el texto tal cual
    if (palabras.length === 0) {
      $elemento.text(texto);
      return;
    }

    // Buscamos sobre la versión sin tildes y en minúsculas, que tiene la misma longitud que el texto original
    var normal = AIPulse.normalizar(texto);

    // Esta lista marca con true cada posición del texto que forma parte de una palabra buscada
    var marcado = [];
    for (var p = 0; p < palabras.length; p++) {
      // Buscamos todas las apariciones de cada palabra y marcamos sus letras
      var desde = normal.indexOf(palabras[p]);
      while (desde !== -1) {
        for (var k = desde; k < desde + palabras[p].length; k++) {
          marcado[k] = true;
        }
        desde = normal.indexOf(palabras[p], desde + palabras[p].length);
      }
    }

    // Ahora recorremos el texto formando tramos seguidos de letras marcadas o sin marcar
    var tramo = "";
    var estadoTramo = !!marcado[0];
    for (var i = 0; i <= texto.length; i++) {
      var actual = !!marcado[i];
      // Cada vez que cambia de marcado a normal o llegamos al final, cerramos el tramo
      if (i === texto.length || actual !== estadoTramo) {
        if (tramo) {
          // Los tramos marcados van dentro de mark y los normales como texto, nunca usamos html para evitar inyecciones
          if (estadoTramo) {
            $elemento.append($("<mark>").text(tramo));
          } else {
            $elemento.append(document.createTextNode(tramo));
          }
        }
        tramo = "";
        estadoTramo = actual;
      }
      // Vamos sumando letras al tramo actual
      if (i < texto.length) {
        tramo += texto.charAt(i);
      }
    }
  };

// Fin de la función, le pasamos el objeto AIPulse
})(window.AIPulse);
