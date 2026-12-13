// Sección Pulso de la comunidad: consulta en directo la API pública de Hacker News y muestra enlaces sobre IA
// Son enlaces externos que no verificamos nosotros, por eso se marcan como Externo y sin verificar

// Modo estricto para detectar errores comunes
"use strict";

// Función que se ejecuta sola, recibe jQuery y el objeto AIPulse
(function ($, AIPulse) {

  // Dirección de la API de búsqueda de Hacker News, ordena los resultados por fecha
  var URL_API = "https://hn.algolia.com/api/v1/search_by_date";
  // Parámetros de la búsqueda: historias sobre AI con al menos 5 puntos y como mucho 8 resultados
  var PARAMETROS = {
    query: "AI",
    tags: "story",
    numericFilters: "points>=5",
    hitsPerPage: 8
  };

  // Evita lanzar dos consultas a la vez si se pulsa el botón varias veces
  var cargando = false;
  // Momento de la última consulta que salió bien
  var ultimaConsulta = null;

  // Revisa cada resultado de la API y lo deja limpio, si falta algo importante lo descarta devolviendo null
  function validarResultado(resultado) {
    // Sin título no nos sirve
    if (!resultado || typeof resultado.title !== "string" || String(resultado.title).trim() === "") {
      return null;
    }
    // El identificador tiene que ser solo números
    if (!/^\d+$/.test(String(resultado.objectID))) {
      return null;
    }
    // Enlace a la conversación del resultado en Hacker News
    var enlaceHN = "https://news.ycombinator.com/item?id=" + resultado.objectID;
    return {
      // Recortamos el título a 200 caracteres por si viene uno enorme
      titulo: String(resultado.title).trim().slice(0, 200),

      // Si el enlace no es seguro usamos el de Hacker News en su lugar
      url: AIPulse.esUrlSegura(resultado.url) ? resultado.url : enlaceHN,
      // Para cada dato comprobamos su tipo y si no es el esperado ponemos un valor por defecto
      puntos: typeof resultado.points === "number" ? resultado.points : 0,
      comentarios: typeof resultado.num_comments === "number" ? resultado.num_comments : 0,
      autor: typeof resultado.author === "string" ? resultado.author.slice(0, 40) : "anónimo",
      fecha: typeof resultado.created_at === "string" ? new Date(resultado.created_at) : null,
      enlaceHN: enlaceHN
    };
  }

  // Convierte una fecha en un texto corto del tipo hace 5 min o hace 2 h
  function haceCuanto(fecha) {
    // Si la fecha no es válida no mostramos nada
    if (!fecha || isNaN(fecha.getTime())) {
      return "";
    }
    // Diferencia en minutos entre ahora y la fecha del resultado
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

  // Dibuja la lista de enlaces de la comunidad
  function pintarResultados(resultados) {
    var $lista = $("#comunidad-lista").empty();
    // Si la API no devuelve nada lo explicamos
    if (resultados.length === 0) {
      $lista.append($("<li>").append(AIPulse.crearEstado("vacio", "Sin resultados recientes", "La comunidad no ha compartido enlaces sobre IA en las últimas horas.")));
      return;
    }
    // Cada resultado lleva su etiqueta de externo, el título enlazado, los puntos, los comentarios y hace cuánto se publicó
    $.each(resultados, function (indice, r) {
      $lista.append(
        $("<li>", { "class": "externo" })
          .append($("<span>", { "class": "etiqueta-externo" }).append(AIPulse.icono("public")).append(document.createTextNode(" Externo · sin verificar")))
          // nofollow indica a los buscadores que no respaldamos ese enlace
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

  // Escribe el mensaje de estado debajo del título de la sección y lo pinta en rojo si es un error
  function mostrarEstado(texto, esError) {
    $("#comunidad-estado").toggleClass("error", Boolean(esError))
      .find(".comunidad-estado__texto").text(texto);
  }

  // Hace la consulta a la API
  function consultar() {
    // Si ya hay una en marcha no hacemos otra
    if (cargando) {
      return;
    }

    // Si el navegador sabe que no hay conexión avisamos sin intentarlo
    if (navigator.onLine === false) {
      mostrarEstado("Sin conexión a Internet. Las noticias editoriales siguen disponibles.", true);
      return;
    }

    cargando = true;
    var $boton = $("#boton-actualizar");

    // Petición AJAX a un servicio externo, con la misma estructura que la carga de los JSON
    $.ajax({
      url: URL_API,
      type: "GET",
      // jQuery convierte este objeto en los parámetros de la dirección
      data: PARAMETROS,
      dataType: "json",
      // Si en 8 segundos no hay respuesta se da por fallida
      timeout: 8000,

      // Antes de enviar desactivamos el botón y hacemos girar su icono
      beforeSend: function () {
        $boton.prop("disabled", true).find(".icono").addClass("icono-girando");
        mostrarEstado("Consultando Hacker News…", false);
      },

      // Si llega bien, primero comprobamos que la respuesta tiene la forma esperada
      success: function (respuesta) {

        if (!respuesta || !Array.isArray(respuesta.hits)) {
          mostrarEstado("La respuesta del servicio no tiene el formato esperado.", true);
          return;
        }
        // Pasamos cada resultado por la validación y nos quedamos con los buenos
        var validos = [];
        $.each(respuesta.hits, function (indice, resultado) {
          var limpio = validarResultado(resultado);
          if (limpio) {
            validos.push(limpio);
          }
        });
        pintarResultados(validos);
        // Guardamos la hora de la consulta y la mostramos en formato español
        ultimaConsulta = new Date();
        mostrarEstado("Última consulta correcta: " + ultimaConsulta.toLocaleTimeString("es-ES") +
          " del " + ultimaConsulta.toLocaleDateString("es-ES"), false);
      },

      // Si falla distinguimos entre tiempo agotado y fallo de conexión
      error: function (xhr, estado) {
        var motivo = estado === "timeout" ? "el servicio no respondió a tiempo" : "no se pudo conectar con el servicio";
        mostrarEstado("Error: " + motivo + ". Se mantiene el contenido editorial de AI PULSE." +
          (ultimaConsulta ? " Los enlaces mostrados son de las " + ultimaConsulta.toLocaleTimeString("es-ES") + "." : ""), true);
        // Si nunca había funcionado mostramos un mensaje de error en lugar de la lista
        if (!ultimaConsulta) {
          $("#comunidad-lista").empty().append($("<li>").append(
            AIPulse.crearEstado("error", "Pulso de la comunidad no disponible", "Puedes volver a intentarlo con el botón «Actualizar».")));
        }
      },

      // Al terminar, haya ido bien o mal, volvemos a activar el botón
      complete: function () {
        cargando = false;
        $boton.prop("disabled", false).find(".icono").removeClass("icono-girando");
      }
    });
  }

  // Cuando el HTML está listo, si la página tiene esta sección, enlazamos el botón y hacemos la primera consulta
  $(function () {
    if ($("#comunidad").length === 0) {
      return;
    }
    $("#boton-actualizar").on("click", consultar);
    consultar();
  });

// Fin de la función, le pasamos jQuery y el objeto AIPulse
})(jQuery, window.AIPulse);
