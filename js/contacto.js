/* =====================================================================
   AI PULSE · contacto.js
   ---------------------------------------------------------------------
   Página contacto.html ("Fuentes y contacto"):
     1. Acordeón de preguntas frecuentes con el widget Accordion de
        jQuery UI (04_IWI.pdf, p. 23).
     2. Listado de todas las fuentes consultadas, generado desde
        data/noticias.json (fuente principal + fuentes adicionales).
     3. Formulario de contacto validado en el lado del cliente
        (05_IWI.pdf, p. 4-8).

   IMPORTANTE: el proyecto no tiene servidor que reciba mensajes. El
   formulario es una DEMOSTRACIÓN ACADÉMICA: valida los datos y muestra
   un resumen, pero no envía ni guarda ningún dato.
   ===================================================================== */

"use strict";

(function ($, AIPulse) {

  var MAX_MENSAJE = 1000;   // Longitud máxima del mensaje

  /* Reglas de validación: un objeto por campo con su función de
     comprobación y el mensaje que se muestra si no se cumple */
  var REGLAS = {
    nombre: {
      validar: function (valor) { return valor.length >= 2 && valor.length <= 60; },
      mensaje: "Escribe tu nombre (entre 2 y 60 caracteres)."
    },
    correo: {
      validar: function (valor) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor); },
      mensaje: "Introduce un correo electrónico válido, por ejemplo nombre@dominio.com."
    },
    motivo: {
      validar: function (valor) { return valor !== ""; },
      mensaje: "Elige el motivo de tu mensaje."
    },
    mensaje: {
      validar: function (valor) { return valor.length >= 20 && valor.length <= MAX_MENSAJE; },
      mensaje: "El mensaje debe tener entre 20 y " + MAX_MENSAJE + " caracteres."
    }
  };

  /**
   * Valida un campo del formulario y muestra u oculta su error.
   * @param {jQuery} $campo Control del formulario (input, select o textarea).
   * @returns {boolean} true si el valor es válido.
   */
  function validarCampo($campo) {
    var nombre = $campo.attr("name");
    var regla = REGLAS[nombre];
    if (!regla) {
      return true;
    }
    var valor = String($campo.val()).trim();
    var valido = regla.validar(valor);
    var $contenedor = $campo.closest(".campo");

    $contenedor.toggleClass("campo--invalido", !valido);
    $campo.attr("aria-invalid", String(!valido));
    $contenedor.find(".campo__error").text(valido ? "" : regla.mensaje);
    return valido;
  }

  /**
   * Genera el listado de fuentes consultadas a partir de noticias.json.
   * Se agrupan por organización y se eliminan las URL repetidas.
   * @param {Object} datos Objeto de noticias.json.
   * @returns {void}
   */
  function pintarFuentesConsultadas(datos) {
    var enlaces = [];
    var vistos = {};
    $.each(datos.noticias, function (indice, noticia) {
      var lista = [{ nombre: noticia.fuente + " · " + noticia.titular, url: noticia.urlFuente }]
        .concat(noticia.fuentesAdicionales || []);
      $.each(lista, function (j, enlace) {
        if (AIPulse.esUrlSegura(enlace.url) && !vistos[enlace.url]) {
          vistos[enlace.url] = true;
          enlaces.push(enlace);
        }
      });
    });

    var $lista = $("#fuentes-consultadas").empty();
    $.each(enlaces, function (indice, enlace) {
      $lista.append($("<li>").append(
        $("<a>", { href: enlace.url, target: "_blank", rel: "noopener noreferrer" }).text(enlace.nombre)
      ));
    });
    $("#total-fuentes").text(enlaces.length);
  }

  $(function () {
    if ($("body").data("pagina") !== "contacto") {
      return;
    }

    /* 1. Acordeón de jQuery UI. Se comprueba que el plugin está cargado
          antes de usarlo; si no, las respuestas quedan visibles. */
    if ($.fn.accordion) {
      $("#preguntas").accordion({
        heightStyle: "content",   // Cada panel mide lo que su contenido
        collapsible: true,        // Permite cerrar todos los paneles
        active: 0
      });
    }

    /* 2. Fuentes consultadas desde el JSON */
    AIPulse.cargarJSON("noticias", pintarFuentesConsultadas, function () {
      $("#fuentes-consultadas").html($("<li>").text("No se pudo cargar el listado de fuentes."));
    });

    /* 3. Formulario */
    var $formulario = $("#formulario-contacto");
    var $mensaje = $("#mensaje");

    // Contador de caracteres del mensaje (evento input)
    $mensaje.on("input", function () {
      var longitud = $(this).val().length;
      $("#contador-mensaje").text(longitud + " / " + MAX_MENSAJE)
        .css("color", longitud > MAX_MENSAJE ? "var(--rojo)" : "");
    });

    // Validación al salir de cada campo (evento blur) y al corregirlo
    $formulario.on("blur", "input, select, textarea", function () {
      validarCampo($(this));
    });
    $formulario.on("input change", ".campo--invalido input, .campo--invalido select, .campo--invalido textarea", function () {
      validarCampo($(this));
    });

    // Envío: se impide el envío real y se valida todo el formulario
    $formulario.on("submit", function (evento) {
      evento.preventDefault();

      var todoValido = true;
      $formulario.find("input[name], select[name], textarea[name]").each(function () {
        if (!validarCampo($(this))) {
          todoValido = false;
        }
      });

      // Casilla obligatoria de lectura del aviso
      var $privacidad = $("#privacidad");
      var aceptada = $privacidad.is(":checked");
      $privacidad.closest(".campo").toggleClass("campo--invalido", !aceptada);
      $privacidad.attr("aria-invalid", String(!aceptada));
      if (!aceptada) {
        todoValido = false;
      }

      if (!todoValido) {
        // Se lleva el foco al primer campo con error
        $formulario.find(".campo--invalido").first().find("input, select, textarea").trigger("focus");
        AIPulse.notificar("Revisa los campos marcados en rojo", "error");
        return;
      }

      // Formulario válido: se muestra un resumen SIN enviar nada
      var nombre = String($("#nombre").val()).trim();
      var motivo = $("#motivo option:selected").text();
      $("#resultado-nombre").text(nombre);
      $("#resultado-motivo").text(motivo);
      $("#formulario-resultado").slideDown(250).attr("tabindex", "-1").trigger("focus");
      $formulario[0].reset();
      $("#contador-mensaje").text("0 / " + MAX_MENSAJE);
    });

    // Al restablecer, se limpian los errores
    $formulario.on("reset", function () {
      $formulario.find(".campo").removeClass("campo--invalido");
      $formulario.find("[aria-invalid]").attr("aria-invalid", "false");
    });
  });

})(jQuery, window.AIPulse);
