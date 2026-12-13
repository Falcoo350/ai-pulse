// Página contacto.html: preguntas frecuentes con el acordeón de jQuery UI, listado de fuentes y formulario con validación
// El formulario es una demostración, valida los datos pero no envía nada a ningún servidor

// Modo estricto para detectar errores comunes
"use strict";

// Función que se ejecuta sola, recibe jQuery y el objeto AIPulse
(function ($, AIPulse) {

  // Longitud máxima del mensaje
  var MAX_MENSAJE = 1000;

  // Reglas de validación de cada campo: una función que dice si el valor es válido y el mensaje de error si no lo es
  var REGLAS = {
    // El nombre debe tener entre 2 y 60 caracteres
    nombre: {
      validar: function (valor) { return valor.length >= 2 && valor.length <= 60; },
      mensaje: "Escribe tu nombre (entre 2 y 60 caracteres)."
    },
    // El correo se comprueba con una expresión regular: texto, arroba, dominio, punto y al menos dos letras
    correo: {
      validar: function (valor) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor); },
      mensaje: "Introduce un correo electrónico válido, por ejemplo nombre@dominio.com."
    },
    // Hay que elegir un motivo del desplegable
    motivo: {
      validar: function (valor) { return valor !== ""; },
      mensaje: "Elige el motivo de tu mensaje."
    },
    // El mensaje debe tener entre 20 y 1000 caracteres
    mensaje: {
      validar: function (valor) { return valor.length >= 20 && valor.length <= MAX_MENSAJE; },
      mensaje: "El mensaje debe tener entre 20 y " + MAX_MENSAJE + " caracteres."
    }
  };

  // Valida un campo, lo marca en rojo si está mal y escribe su mensaje de error debajo
  function validarCampo($campo) {
    // El atributo name del campo nos dice qué regla aplicar
    var nombre = $campo.attr("name");
    var regla = REGLAS[nombre];
    // Si el campo no tiene regla lo damos por bueno
    if (!regla) {
      return true;
    }
    // Quitamos los espacios del principio y del final antes de validar
    var valor = String($campo.val()).trim();
    var valido = regla.validar(valor);
    var $contenedor = $campo.closest(".campo");

    // La clase campo--invalido pinta el campo en rojo y aria-invalid avisa a los lectores de pantalla
    $contenedor.toggleClass("campo--invalido", !valido);
    $campo.attr("aria-invalid", String(!valido));
    // El texto de error va en un párrafo con aria-live para que se anuncie al aparecer
    $contenedor.find(".campo__error").text(valido ? "" : regla.mensaje);
    return valido;
  }

  // Construye la lista de todas las fuentes consultadas sin repetir ninguna
  function pintarFuentesConsultadas(datos) {
    var enlaces = [];
    // Este objeto recuerda las direcciones ya añadidas para no repetirlas
    var vistos = {};
    $.each(datos.noticias, function (indice, noticia) {
      // Cada noticia aporta su fuente principal y sus fuentes adicionales
      var lista = [{ nombre: noticia.fuente + " · " + noticia.titular, url: noticia.urlFuente }]
        .concat(noticia.fuentesAdicionales || []);
      $.each(lista, function (j, enlace) {
        if (AIPulse.esUrlSegura(enlace.url) && !vistos[enlace.url]) {
          vistos[enlace.url] = true;
          enlaces.push(enlace);
        }
      });
    });

    // Pintamos la lista y el total de fuentes
    var $lista = $("#fuentes-consultadas").empty();
    $.each(enlaces, function (indice, enlace) {
      $lista.append($("<li>").append(
        $("<a>", { href: enlace.url, target: "_blank", rel: "noopener noreferrer" }).text(enlace.nombre)
      ));
    });
    $("#total-fuentes").text(enlaces.length);
  }

  // Cuando el HTML está listo arrancamos la página, solo en contacto.html
  $(function () {
    if ($("body").data("pagina") !== "contacto") {
      return;
    }

    // Si jQuery UI ha cargado convertimos las preguntas frecuentes en un acordeón
    if ($.fn.accordion) {
      $("#preguntas").accordion({
        // heightStyle content ajusta cada panel a su contenido, collapsible permite cerrarlos todos y active abre el primero
        heightStyle: "content",
        collapsible: true,
        active: 0
      });
    }

    // Pedimos las noticias para sacar de ellas el listado de fuentes
    AIPulse.cargarJSON("noticias", pintarFuentesConsultadas, function () {
      $("#fuentes-consultadas").html($("<li>").text("No se pudo cargar el listado de fuentes."));
    });

    // Guardamos el formulario y el campo del mensaje para usarlos varias veces
    var $formulario = $("#formulario-contacto");
    var $mensaje = $("#mensaje");

    // Contador de caracteres del mensaje que se pone en rojo si se pasa del máximo
    $mensaje.on("input", function () {
      var longitud = $(this).val().length;
      $("#contador-mensaje").text(longitud + " / " + MAX_MENSAJE)
        .css("color", longitud > MAX_MENSAJE ? "var(--rojo)" : "");
    });

    // Cada campo se valida al salir de él con el evento blur
    $formulario.on("blur", "input, select, textarea", function () {
      validarCampo($(this));
    });
    // Si un campo ya estaba en rojo se vuelve a validar mientras se corrige para quitar el error en cuanto esté bien
    $formulario.on("input change", ".campo--invalido input, .campo--invalido select, .campo--invalido textarea", function () {
      validarCampo($(this));
    });

    // Al enviar el formulario
    $formulario.on("submit", function (evento) {
      // preventDefault evita que la página se recargue, el formulario no se manda a ningún sitio
      evento.preventDefault();

      // Validamos todos los campos y si alguno falla lo apuntamos
      var todoValido = true;
      $formulario.find("input[name], select[name], textarea[name]").each(function () {
        if (!validarCampo($(this))) {
          todoValido = false;
        }
      });

      // La casilla de privacidad es obligatoria
      var $privacidad = $("#privacidad");
      var aceptada = $privacidad.is(":checked");
      $privacidad.closest(".campo").toggleClass("campo--invalido", !aceptada);
      $privacidad.attr("aria-invalid", String(!aceptada));
      if (!aceptada) {
        todoValido = false;
      }

      // Si algo está mal llevamos el foco al primer campo con error y avisamos
      if (!todoValido) {

        $formulario.find(".campo--invalido").first().find("input, select, textarea").trigger("focus");
        AIPulse.notificar("Revisa los campos marcados en rojo", "error");
        return;
      }

      // Si todo está bien mostramos un resumen con el nombre y el motivo y lo anunciamos moviendo el foco
      var nombre = String($("#nombre").val()).trim();
      var motivo = $("#motivo option:selected").text();
      $("#resultado-nombre").text(nombre);
      $("#resultado-motivo").text(motivo);
      $("#formulario-resultado").slideDown(250).attr("tabindex", "-1").trigger("focus");
      // reset vacía el formulario y dejamos el contador a cero
      $formulario[0].reset();
      $("#contador-mensaje").text("0 / " + MAX_MENSAJE);
    });

    // Al reiniciar el formulario quitamos todas las marcas de error
    $formulario.on("reset", function () {
      $formulario.find(".campo").removeClass("campo--invalido");
      $formulario.find("[aria-invalid]").attr("aria-invalid", "false");
    });
  });

// Fin de la función, le pasamos jQuery y el objeto AIPulse
})(jQuery, window.AIPulse);
