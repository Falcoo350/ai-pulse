/* =====================================================================
   AI PULSE · actualidad.js
   ---------------------------------------------------------------------
   "Pulso de la comunidad": complemento EXTERNO a las noticias
   editoriales. Consulta la API pública de Hacker News que ofrece
   Algolia (https://hn.algolia.com/api) para mostrar los enlaces más
   recientes sobre IA compartidos por la comunidad de desarrolladores.

   Por qué esta API:
     · Devuelve JSON y admite peticiones desde el navegador (CORS
       comprobado: responde con la cabecera Access-Control-Allow-Origin).
     · Es pública y no necesita ninguna clave privada.
     · Funciona desde GitHub Pages porque la petición sale del navegador.

   Medidas de seguridad y calidad:
     · Cada resultado se VALIDA antes de usarlo (tipos y formato).
     · Solo se aceptan enlaces http/https; el texto se inserta con
       .text(), nunca como HTML, para evitar inyecciones de código.
     · Los resultados se marcan como "Externo · sin verificar" para
       diferenciarlos de las noticias verificadas por AI PULSE.
     · Si el servicio falla, se mantiene el contenido editorial local y
       se informa al usuario. No se simulan actualizaciones.
   ===================================================================== */

"use strict";

(function ($, AIPulse) {

  /* Dirección del servicio y parámetros de la consulta */
  var URL_API = "https://hn.algolia.com/api/v1/search_by_date";
  var PARAMETROS = {
    query: "AI",                 // Término buscado
    tags: "story",               // Solo historias (no comentarios)
    numericFilters: "points>=5", // Mínimo de votos para reducir el ruido
    hitsPerPage: 8               // Número de resultados
  };

  var cargando = false;          // Evita lanzar dos peticiones a la vez
  var ultimaConsulta = null;     // Fecha de la última consulta correcta

  /**
   * Comprueba que un resultado de la API tiene los campos necesarios
   * con el tipo correcto y lo convierte en un objeto limpio.
   * @param {Object} resultado Elemento del array "hits" de la API.
   * @returns {Object|null} Objeto {titulo, url, puntos, autor, fecha, comentarios, enlaceHN} o null si no es válido.
   */
  function validarResultado(resultado) {
    if (!resultado || typeof resultado.title !== "string" || String(resultado.title).trim() === "") {
      return null;
    }
    if (!/^\d+$/.test(String(resultado.objectID))) {
      return null;
    }
    var enlaceHN = "https://news.ycombinator.com/item?id=" + resultado.objectID;
    return {
      titulo: String(resultado.title).trim().slice(0, 200),
      // Si la historia no tiene URL externa o no es segura, se enlaza a la discusión en Hacker News
      url: AIPulse.esUrlSegura(resultado.url) ? resultado.url : enlaceHN,
      puntos: typeof resultado.points === "number" ? resultado.points : 0,
      comentarios: typeof resultado.num_comments === "number" ? resultado.num_comments : 0,
      autor: typeof resultado.author === "string" ? resultado.author.slice(0, 40) : "anónimo",
      fecha: typeof resultado.created_at === "string" ? new Date(resultado.created_at) : null,
      enlaceHN: enlaceHN
    };
  }

  /**
   * Convierte una fecha en un texto relativo ("hace 3 h").
   * @param {Date|null} fecha Fecha de publicación.
   * @returns {string}
   */
  function haceCuanto(fecha) {
    if (!fecha || isNaN(fecha.getTime())) {
      return "";
    }
    var minutos = Math.round((Date.now() - fecha.getTime()) / 60000);
    if (minutos < 1) {
      return "ahora";
    } else if (minutos < 60) {
      return "hace " + minutos + " min";
    } else if (minutos < 1440) {
      return "hace " + Math.round(minutos / 60) + " h";
    }
    return "hace " + Math.round(minutos / 1440) + " d";
  }

  /**
   * Dibuja la lista de resultados externos.
   * @param {Object[]} resultados Resultados ya validados.
   * @returns {void}
   */
  function pintarResultados(resultados) {
    var $lista = $("#comunidad-lista").empty();
    if (resultados.length === 0) {
      $lista.append($("<li>").append(AIPulse.crearEstado("vacio", "Sin resultados recientes", "La comunidad no ha compartido enlaces sobre IA en las últimas horas.")));
      return;
    }
    $.each(resultados, function (indice, r) {
      $lista.append(
        $("<li>", { "class": "externo" })
          .append($("<span>", { "class": "etiqueta-externo" }).append(AIPulse.icono("public")).append(document.createTextNode(" Externo · sin verificar")))
          .append($("<a>", { "class": "externo__titulo", href: r.url, target: "_blank", rel: "noopener noreferrer nofollow" }).text(r.titulo))
          .append(
            $("<div>", { "class": "externo__meta" })
              .append($("<span>").text(r.puntos + " puntos"))
              .append($("<a>", { href: r.enlaceHN, target: "_blank", rel: "noopener noreferrer nofollow" }).text(r.comentarios + " comentarios"))
              .append($("<span>").text(haceCuanto(r.fecha)))
          )
      );
    });
  }

  /**
   * Escribe el estado de la consulta (hora de la última consulta correcta
   * o mensaje de error) en la zona aria-live del panel.
   * @param {string} texto Mensaje.
   * @param {boolean} esError Si es true se muestra en rojo.
   * @returns {void}
   */
  function mostrarEstado(texto, esError) {
    $("#comunidad-estado").toggleClass("error", Boolean(esError))
      .find(".comunidad-estado__texto").text(texto);
  }

  /**
   * Actualiza el indicador «API comunidad» de la cabecera HUD.
   * @param {string} estado "consultando", "ok" o "error".
   * @param {string} valor  Texto del indicador (por ejemplo, el número de enlaces).
   * @returns {void}
   */
  function actualizarIndicador(estado, valor) {
    $("#ind-comunidad").text(valor);
    $("#led-comunidad").toggleClass("led--ok", estado === "ok").toggleClass("led--error", estado === "error");
  }

  /**
   * Consulta la API externa con $.ajax() y actualiza la lista.
   * @returns {void}
   */
  function consultar() {
    if (cargando) {
      return;
    }
    // Si el navegador indica que no hay conexión, se avisa sin hacer la petición
    if (navigator.onLine === false) {
      mostrarEstado("Sin conexión a Internet. Las noticias editoriales siguen disponibles.", true);
      actualizarIndicador("error", "Sin conexión");
      return;
    }

    cargando = true;
    var $boton = $("#boton-actualizar");

    $.ajax({
      url: URL_API,
      type: "GET",
      data: PARAMETROS,            // jQuery los añade a la URL: ?query=AI&tags=story...
      dataType: "json",
      timeout: 8000,               // Si tarda más de 8 s, se considera un error
      // Antes de enviar: se desactiva el botón y se muestra el icono girando
      beforeSend: function () {
        $boton.prop("disabled", true).find(".icono").addClass("icono-girando");
        mostrarEstado("Consultando Hacker News…", false);
        actualizarIndicador("consultando", "…");
      },
      // Respuesta correcta: se valida, se limpia y se dibuja cada resultado
      success: function (respuesta) {
        // Validación de la estructura general de la respuesta
        if (!respuesta || !Array.isArray(respuesta.hits)) {
          mostrarEstado("La respuesta del servicio no tiene el formato esperado.", true);
          return;
        }
        var validos = [];
        $.each(respuesta.hits, function (indice, resultado) {
          var limpio = validarResultado(resultado);
          if (limpio) {
            validos.push(limpio);
          }
        });
        pintarResultados(validos);
        actualizarIndicador("ok", validos.length + " enlaces");
        ultimaConsulta = new Date();
        mostrarEstado("Última consulta correcta: " + ultimaConsulta.toLocaleTimeString("es-ES") +
          " del " + ultimaConsulta.toLocaleDateString("es-ES"), false);
      },
      // Error de red, de CORS o tiempo agotado: se informa sin borrar el contenido editorial
      error: function (xhr, estado) {
        var motivo = estado === "timeout" ? "el servicio no respondió a tiempo" : "no se pudo conectar con el servicio";
        mostrarEstado("Error: " + motivo + ". Se mantiene el contenido editorial de AI PULSE." +
          (ultimaConsulta ? " Los enlaces mostrados son de las " + ultimaConsulta.toLocaleTimeString("es-ES") + "." : ""), true);
        actualizarIndicador("error", "Sin señal");
        if (!ultimaConsulta) {
          $("#comunidad-lista").empty().append($("<li>").append(
            AIPulse.crearEstado("error", "Pulso de la comunidad no disponible", "Puedes volver a intentarlo con el botón «Actualizar».")));
        }
      },
      // Siempre al terminar (éxito o error): se reactiva el botón
      complete: function () {
        cargando = false;
        $boton.prop("disabled", false).find(".icono").removeClass("icono-girando");
      }
    });
  }

  /* Inicio: solo en la portada, donde existe la sección #comunidad */
  $(function () {
    if ($("#comunidad").length === 0) {
      return;
    }
    $("#boton-actualizar").on("click", consultar);
    consultar();   // Primera consulta automática al cargar la página
  });

})(jQuery, window.AIPulse);
