/* =====================================================================
   AI PULSE · detalle.js
   ---------------------------------------------------------------------
   Lógica de la página de DETALLE (noticia.html). Una única plantilla
   HTML sirve para todas las noticias: la noticia concreta se indica en
   la URL con el parámetro id, por ejemplo noticia.html?id=n001.

   Funcionamiento:
     1. Se lee el parámetro "id" de la URL (AIPulse.obtenerParametro).
     2. Se carga data/noticias.json con AJAX (AIPulse.cargarJSON).
     3. Se busca la noticia con ese id y se genera el artículo con jQuery.
     4. Si el id no existe o falta, se muestra un mensaje y un enlace a
        la portada (tratamiento de errores).
   Además gestiona las herramientas de lectura: guardar, modo enfoque,
   tamaño del texto, impresión y barra de progreso de lectura.
   ===================================================================== */

"use strict";

(function ($, AIPulse) {

  /* Tamaños de texto permitidos para los botones A- / A+ (en rem) */
  var TAMANOS = [0.98, 1.05, 1.12, 1.22, 1.34];
  var tamanoActual = 2;   // Índice del tamaño inicial (1.12 rem)

  /**
   * Muestra un estado de error en lugar del artículo.
   * @param {string} titulo  Mensaje principal.
   * @param {string} detalle Explicación para el usuario.
   * @returns {void}
   */
  function mostrarError(titulo, detalle) {
    document.title = "Noticia no disponible · AI PULSE";
    $("#articulo").empty()
      .append(AIPulse.crearEstado("error", titulo, detalle))
      .append($("<p>", { "class": "explorador__mas" })
        .append($("<a>", { "class": "boton", href: "index.html" }).append(AIPulse.icono("arrow_back")).append(document.createTextNode(" Volver a la portada"))));
  }

  /**
   * Genera todo el contenido del artículo a partir de la noticia.
   * @param {Object} noticia Noticia encontrada en el JSON.
   * @param {Object} datos   Objeto completo de noticias.json.
   * @returns {void}
   */
  function pintarNoticia(noticia, datos) {
    var categoria = AIPulse.obtenerCategoria(datos, noticia.categoria);
    var tipo = AIPulse.nombreTipoFuente(datos, noticia.tipoFuente);

    // Título de la pestaña y metadescripción para buscadores
    document.title = noticia.titular + " · AI PULSE";
    $("meta[name='description']").attr("content", noticia.subtitulo);

    // Migas de pan: Portada / Categoría / Noticia
    $("#migas-categoria").attr("href", "index.html?cat=" + encodeURIComponent(noticia.categoria)).text(categoria.nombre);
    $("#migas-actual").text(noticia.titular);

    // Cabecera del artículo
    $("#articulo-categoria").css("--cat", categoria.color).text(categoria.nombre);
    $("#articulo-tipo").attr("data-tipo", noticia.tipoFuente).text(tipo);
    $("#articulo-titulo").text(noticia.titular);
    $("#articulo-subtitulo").text(noticia.subtitulo);
    $("#meta-fuente").text(noticia.fuente);
    $("#meta-fecha").text(AIPulse.formatearFecha(noticia.fechaPublicacion)).attr("datetime", noticia.fechaPublicacion);
    $("#meta-lectura").text(AIPulse.tiempoLectura(noticia) + " min de lectura");
    $("#boton-guardar-detalle").attr("data-id", noticia.id).data("id", noticia.id);

    // Imagen principal con pie de foto que indica su procedencia
    $("#articulo-imagen").attr({ src: noticia.imagen, alt: noticia.altImagen });
    $("#articulo-credito").text(noticia.creditoImagen);

    // Puntos clave (lista)
    var $claves = $("#lista-claves").empty();
    $.each(noticia.puntosClave || [], function (indice, punto) {
      $claves.append($("<li>").text(punto));
    });
    $("#claves").toggle((noticia.puntosClave || []).length > 0);

    // Cuerpo: un párrafo <p> por cada elemento del array "contenido"
    var $cuerpo = $("#articulo-cuerpo").empty();
    for (var i = 0; i < noticia.contenido.length; i++) {
      $cuerpo.append($("<p>").text(noticia.contenido[i]));
    }

    // Contexto
    $("#contexto-texto").text(noticia.contexto || "");
    $("#contexto").toggle(Boolean(noticia.contexto));

    // Enlace a la fuente original y fuentes adicionales (solo URL seguras)
    var $fuentes = $("#lista-fuentes-originales").empty();
    var enlaces = [{ nombre: noticia.fuente + " · Publicación original", url: noticia.urlFuente }].concat(noticia.fuentesAdicionales || []);
    $.each(enlaces, function (indice, enlace) {
      if (!AIPulse.esUrlSegura(enlace.url)) {
        return;
      }
      $fuentes.append($("<li>").append(
        $("<a>", { href: enlace.url, target: "_blank", rel: "noopener noreferrer" })
          .text(enlace.nombre)
          .append(AIPulse.icono("open_in_new"))
      ));
    });
    $("#boton-fuente-original").attr("href", AIPulse.esUrlSegura(noticia.urlFuente) ? noticia.urlFuente : "#");

    // Etiquetas
    var $etiquetas = $("#etiquetas").empty();
    $.each(noticia.etiquetas, function (indice, etiqueta) {
      $etiquetas.append($("<li>").text("#" + etiqueta));
    });

    // Ficha lateral (lista de descripción <dl>, 02_IWI.pdf, p. 35)
    $("#ficha-fuente").text(noticia.fuente);
    $("#ficha-tipo").text(tipo);
    $("#ficha-publicada").text(AIPulse.formatearFecha(noticia.fechaPublicacion));
    $("#ficha-verificada").text(AIPulse.formatearFecha(noticia.fechaVerificacion));
    $("#ficha-categoria").text(categoria.nombre);
    $("#ficha-id").text(noticia.id);

    pintarRelacionadas(noticia, datos);
    pintarNavegacion(noticia, datos);

    AIPulse.sincronizarGuardadas();
    $("#articulo").attr("aria-busy", "false");
  }

  /**
   * Noticias relacionadas: hasta 3 de la misma categoría; si no hay
   * suficientes, se completan con las más recientes.
   * @param {Object} actual Noticia que se está leyendo.
   * @param {Object} datos  Objeto completo de noticias.json.
   * @returns {void}
   */
  function pintarRelacionadas(actual, datos) {
    var ordenadas = datos.noticias.slice().sort(function (a, b) {
      return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
    });
    var relacionadas = [];

    // Primera pasada: misma categoría
    $.each(ordenadas, function (indice, n) {
      if (n.id !== actual.id && n.categoria === actual.categoria && relacionadas.length < 3) {
        relacionadas.push(n);
      }
    });
    // Segunda pasada: se completa con otras recientes
    $.each(ordenadas, function (indice, n) {
      if (n.id !== actual.id && relacionadas.indexOf(n) === -1 && relacionadas.length < 3) {
        relacionadas.push(n);
      }
    });

    var $lista = $("#relacionadas").empty();
    $.each(relacionadas, function (indice, n) {
      $lista.append($("<li>").append(
        $("<a>", { href: AIPulse.urlNoticia(n.id) })
          .append($("<img>", { src: n.imagen, alt: "", loading: "lazy" }).attr({ width: 80, height: 52 }))
          .append($("<span>").text(n.titular))
      ));
    });
  }

  /**
   * Enlaces "anterior" y "siguiente" según el orden cronológico.
   * @param {Object} actual Noticia actual.
   * @param {Object} datos  Objeto completo de noticias.json.
   * @returns {void}
   */
  function pintarNavegacion(actual, datos) {
    var ordenadas = datos.noticias.slice().sort(function (a, b) {
      return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
    });
    var posicion = -1;
    for (var i = 0; i < ordenadas.length; i++) {
      if (ordenadas[i].id === actual.id) {
        posicion = i;
      }
    }
    var $nav = $("#navegacion-noticias").empty();
    var anterior = ordenadas[posicion + 1];   // Más antigua
    var siguiente = ordenadas[posicion - 1];  // Más reciente

    $nav.append(anterior ?
      $("<a>", { href: AIPulse.urlNoticia(anterior.id) }).append($("<span>").text("Noticia anterior")).append(document.createTextNode(anterior.titular)) :
      $("<span>"));
    $nav.append(siguiente ?
      $("<a>", { "class": "siguiente", href: AIPulse.urlNoticia(siguiente.id) }).append($("<span>").text("Noticia siguiente")).append(document.createTextNode(siguiente.titular)) :
      $("<span>"));
  }

  /**
   * Actualiza el ancho de la barra de progreso de lectura según el
   * desplazamiento vertical dentro del artículo.
   * @returns {void}
   */
  function actualizarProgreso() {
    var $cuerpo = $("#articulo-cuerpo");
    if ($cuerpo.length === 0 || $cuerpo.is(":empty")) {
      return;
    }
    var inicio = $cuerpo.offset().top - $(window).height() * 0.3;
    var fin = $cuerpo.offset().top + $cuerpo.outerHeight() - $(window).height() * 0.6;
    var porcentaje = (($(window).scrollTop() - inicio) / (fin - inicio)) * 100;
    porcentaje = Math.max(0, Math.min(100, porcentaje));   // Se limita entre 0 y 100
    $("#progreso-lectura").css("width", porcentaje + "%");
  }


  /* -------------------------------------------------------------------
     INICIO: solo en noticia.html
     ------------------------------------------------------------------- */
  $(function () {
    if ($("body").data("pagina") !== "detalle") {
      return;
    }

    var id = AIPulse.obtenerParametro("id");

    // Validación del parámetro: debe existir y tener el formato n + 3 cifras
    if (!id || !/^n\d{3}$/.test(id)) {
      mostrarError("No se ha indicado ninguna noticia válida",
        "La dirección debe tener el formato noticia.html?id=n001. Vuelve a la portada y elige una noticia.");
      return;
    }

    AIPulse.cargarJSON("noticias", function (datos) {
      var noticia = AIPulse.buscarPorId(datos.noticias, id);
      if (!noticia) {
        mostrarError("La noticia solicitada no existe", "No hay ninguna noticia con el identificador «" + id + "». Puede que se haya retirado de la edición.");
        return;
      }
      pintarNoticia(noticia, datos);
    }, function (motivo) {
      mostrarError("No se pudo cargar la noticia", "Error al leer data/noticias.json (" + motivo + "). Abre la web desde un servidor o desde GitHub Pages.");
    });

    // Modo enfoque: oculta elementos secundarios añadiendo una clase al <body>
    $("#boton-enfoque").on("click", function () {
      $("body").toggleClass("modo-enfoque");
      var activo = $("body").hasClass("modo-enfoque");
      $(this).toggleClass("activo", activo).attr("aria-pressed", String(activo));
      $(this).find(".boton__texto").text(activo ? "Salir del modo enfoque" : "Modo enfoque");
      AIPulse.notificar(activo ? "Modo enfoque activado" : "Modo enfoque desactivado", "center_focus_strong");
    });

    // Tamaño del texto: se cambia la variable CSS --tam-texto con .css()
    $(".boton-tamano").on("click", function () {
      var cambio = $(this).data("cambio");   // +1 o -1 desde el atributo data-cambio
      tamanoActual = Math.max(0, Math.min(TAMANOS.length - 1, tamanoActual + cambio));
      $("#articulo-cuerpo").css("--tam-texto", TAMANOS[tamanoActual] + "rem");
      $(".boton-tamano[data-cambio='-1']").prop("disabled", tamanoActual === 0);
      $(".boton-tamano[data-cambio='1']").prop("disabled", tamanoActual === TAMANOS.length - 1);
    });

    // Imprimir la noticia (responsive.css incluye estilos para impresión)
    $("#boton-imprimir").on("click", function () {
      window.print();
    });

    // Barra de progreso: se recalcula al desplazarse y al cambiar el tamaño
    $(window).on("scroll resize", actualizarProgreso);
  });

})(jQuery, window.AIPulse);
