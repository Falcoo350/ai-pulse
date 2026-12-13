// Página de detalle de una noticia: lee el id de la dirección, busca esa noticia en el JSON y rellena la plantilla de noticia.html
// Además lleva las herramientas de lectura: modo enfoque, tamaño de letra, imprimir y barra de progreso

// Modo estricto para detectar errores comunes
"use strict";

// Función que se ejecuta sola, recibe jQuery y el objeto AIPulse
(function ($, AIPulse) {

  // Tamaños de letra posibles para el texto de la noticia, en rem
  var TAMANOS = [0.98, 1.05, 1.12, 1.22, 1.34];
  // Empezamos en el tamaño del medio de la lista
  var tamanoActual = 2;

  // Muestra un mensaje de error en lugar del artículo, con un botón para volver a la portada
  function mostrarError(titulo, detalle) {
    // También cambiamos el título de la pestaña para que se entienda que algo ha fallado
    document.title = "Noticia no disponible · AI PULSE";
    $("#articulo").empty()
      .append(AIPulse.crearEstado("error", titulo, detalle))
      .append($("<p>", { "class": "explorador__mas" })
        .append($("<a>", { "class": "boton", href: "index.html" }).append(AIPulse.icono("arrow_back")).append(document.createTextNode(" Volver a la portada"))));
  }

  // Rellena todos los huecos de la plantilla con los datos de la noticia
  function pintarNoticia(noticia, datos) {
    var categoria = AIPulse.obtenerCategoria(datos, noticia.categoria);
    var tipo = AIPulse.nombreTipoFuente(datos, noticia.tipoFuente);

    // El título de la pestaña y la descripción pasan a ser los de esta noticia
    document.title = noticia.titular + " · AI PULSE";
    $("meta[name='description']").attr("content", noticia.subtitulo);

    // Migas de pan: Portada, la categoría con su enlace y el titular actual
    $("#migas-categoria").attr("href", "index.html?cat=" + encodeURIComponent(noticia.categoria)).text(categoria.nombre);
    $("#migas-actual").text(noticia.titular);

    // Cabecera del artículo: categoría, tipo de fuente, titular, subtítulo y datos de publicación
    $("#articulo-categoria").css("--cat", categoria.color).text(categoria.nombre);
    $("#articulo-tipo").attr("data-tipo", noticia.tipoFuente).text(tipo);
    $("#articulo-titulo").text(noticia.titular);
    $("#articulo-subtitulo").text(noticia.subtitulo);
    $("#meta-fuente").text(noticia.fuente);
    // El atributo datetime guarda la fecha en formato de máquina para buscadores y lectores
    $("#meta-fecha").text(AIPulse.formatearFecha(noticia.fechaPublicacion)).attr("datetime", noticia.fechaPublicacion);
    $("#meta-lectura").text(AIPulse.tiempoLectura(noticia) + " min de lectura");
    // El botón de guardar necesita saber qué noticia es
    $("#boton-guardar-detalle").attr("data-id", noticia.id).data("id", noticia.id);

    // Imagen principal con su texto alternativo y su crédito
    $("#articulo-imagen").attr({ src: noticia.imagen, alt: noticia.altImagen });
    $("#articulo-credito").text(noticia.creditoImagen);

    // Recuadro de puntos clave, si la noticia no tiene se oculta
    var $claves = $("#lista-claves").empty();
    $.each(noticia.puntosClave || [], function (indice, punto) {
      $claves.append($("<li>").text(punto));
    });
    $("#claves").toggle((noticia.puntosClave || []).length > 0);

    // Cuerpo de la noticia: un párrafo por cada elemento del contenido, siempre con text para evitar inyecciones
    var $cuerpo = $("#articulo-cuerpo").empty();
    for (var i = 0; i < noticia.contenido.length; i++) {
      $cuerpo.append($("<p>").text(noticia.contenido[i]));
    }

    // Recuadro de contexto, se oculta si está vacío
    $("#contexto-texto").text(noticia.contexto || "");
    $("#contexto").toggle(Boolean(noticia.contexto));

    // Lista de fuentes originales, primero la principal y después las adicionales
    var $fuentes = $("#lista-fuentes-originales").empty();
    var enlaces = [{ nombre: noticia.fuente + " · Publicación original", url: noticia.urlFuente }].concat(noticia.fuentesAdicionales || []);
    $.each(enlaces, function (indice, enlace) {
      // Solo mostramos enlaces que empiezan por http o https
      if (!AIPulse.esUrlSegura(enlace.url)) {
        return;
      }
      $fuentes.append($("<li>").append(
        // Se abren en otra pestaña con rel noopener noreferrer por seguridad
        $("<a>", { href: enlace.url, target: "_blank", rel: "noopener noreferrer" })
          .text(enlace.nombre)
          .append(AIPulse.icono("open_in_new"))
      ));
    });
    // El botón grande de ir a la fuente original usa el mismo enlace
    $("#boton-fuente-original").attr("href", AIPulse.esUrlSegura(noticia.urlFuente) ? noticia.urlFuente : "#");

    // Etiquetas de la noticia con una almohadilla delante
    var $etiquetas = $("#etiquetas").empty();
    $.each(noticia.etiquetas, function (indice, etiqueta) {
      $etiquetas.append($("<li>").text("#" + etiqueta));
    });

    // Ficha técnica de la barra lateral con fuente, tipo, fechas, categoría e identificador
    $("#ficha-fuente").text(noticia.fuente);
    $("#ficha-tipo").text(tipo);
    $("#ficha-publicada").text(AIPulse.formatearFecha(noticia.fechaPublicacion));
    $("#ficha-verificada").text(AIPulse.formatearFecha(noticia.fechaVerificacion));
    $("#ficha-categoria").text(categoria.nombre);
    $("#ficha-id").text(noticia.id);

    // Noticias relacionadas y enlaces a la anterior y la siguiente
    pintarRelacionadas(noticia, datos);
    pintarNavegacion(noticia, datos);

    // Ponemos el botón de guardar en su estado correcto y avisamos de que el artículo ya ha cargado
    AIPulse.sincronizarGuardadas();
    $("#articulo").attr("aria-busy", "false");
  }

  // Elige tres noticias relacionadas: primero de la misma categoría y si faltan se completan con las más recientes
  function pintarRelacionadas(actual, datos) {
    // Ordenamos de la más nueva a la más antigua
    var ordenadas = datos.noticias.slice().sort(function (a, b) {
      return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
    });
    var relacionadas = [];

    // Primera pasada: misma categoría y que no sea la noticia actual
    $.each(ordenadas, function (indice, n) {
      if (n.id !== actual.id && n.categoria === actual.categoria && relacionadas.length < 3) {
        relacionadas.push(n);
      }
    });

    // Segunda pasada: rellenamos hasta tres con cualquier otra que no esté ya
    $.each(ordenadas, function (indice, n) {
      if (n.id !== actual.id && relacionadas.indexOf(n) === -1 && relacionadas.length < 3) {
        relacionadas.push(n);
      }
    });

    // Cada relacionada es un enlace con miniatura y titular
    var $lista = $("#relacionadas").empty();
    $.each(relacionadas, function (indice, n) {
      $lista.append($("<li>").append(
        $("<a>", { href: AIPulse.urlNoticia(n.id) })
          .append($("<img>", { src: n.imagen, alt: "", loading: "lazy" }).attr({ width: 80, height: 52 }))
          .append($("<span>").text(n.titular))
      ));
    });
  }

  // Crea los enlaces a la noticia anterior y a la siguiente en orden de fecha
  function pintarNavegacion(actual, datos) {
    var ordenadas = datos.noticias.slice().sort(function (a, b) {
      return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
    });
    // Buscamos en qué posición de la lista está la noticia actual
    var posicion = -1;
    for (var i = 0; i < ordenadas.length; i++) {
      if (ordenadas[i].id === actual.id) {
        posicion = i;
      }
    }
    var $nav = $("#navegacion-noticias").empty();
    // Como la lista va de nueva a antigua, la anterior está una posición más abajo y la siguiente una más arriba
    var anterior = ordenadas[posicion + 1];
    var siguiente = ordenadas[posicion - 1];

    // Si no hay anterior o siguiente ponemos un hueco vacío para que la rejilla no se descoloque
    $nav.append(anterior ?
      $("<a>", { href: AIPulse.urlNoticia(anterior.id) }).append($("<span>").text("Noticia anterior")).append(document.createTextNode(anterior.titular)) :
      $("<span>"));
    $nav.append(siguiente ?
      $("<a>", { "class": "siguiente", href: AIPulse.urlNoticia(siguiente.id) }).append($("<span>").text("Noticia siguiente")).append(document.createTextNode(siguiente.titular)) :
      $("<span>"));
  }

  // Barra de progreso de lectura: calcula qué parte del texto se ha leído según el scroll
  function actualizarProgreso() {
    var $cuerpo = $("#articulo-cuerpo");
    // Si todavía no hay texto no calculamos nada
    if ($cuerpo.length === 0 || $cuerpo.is(":empty")) {
      return;
    }
    // El cálculo empieza un poco antes del texto y termina un poco antes de su final para que llegue al cien por cien
    var inicio = $cuerpo.offset().top - $(window).height() * 0.3;
    var fin = $cuerpo.offset().top + $cuerpo.outerHeight() - $(window).height() * 0.6;
    // Pasamos la posición del scroll a un porcentaje y lo limitamos entre cero y cien
    var porcentaje = (($(window).scrollTop() - inicio) / (fin - inicio)) * 100;
    porcentaje = Math.max(0, Math.min(100, porcentaje));
    // El porcentaje se aplica como ancho de la barra
    $("#progreso-lectura").css("width", porcentaje + "%");
  }

  // Cuando el HTML está listo arrancamos la página de detalle
  $(function () {
    // Este archivo solo trabaja en noticia.html
    if ($("body").data("pagina") !== "detalle") {
      return;
    }

    // Leemos el id de la dirección, por ejemplo n001
    var id = AIPulse.obtenerParametro("id");

    // Si no hay id o no tiene el formato correcto mostramos un error y no seguimos
    if (!id || !/^n\d{3}$/.test(id)) {
      mostrarError("No se ha indicado ninguna noticia válida",
        "La dirección debe tener el formato noticia.html?id=n001. Vuelve a la portada y elige una noticia.");
      return;
    }

    // Pedimos las noticias por AJAX y buscamos la que corresponde al id
    AIPulse.cargarJSON("noticias", function (datos) {
      var noticia = AIPulse.buscarPorId(datos.noticias, id);
      // Si el id no existe en el JSON lo decimos claramente
      if (!noticia) {
        mostrarError("La noticia solicitada no existe", "No hay ninguna noticia con el identificador «" + id + "». Puede que se haya retirado de la edición.");
        return;
      }
      pintarNoticia(noticia, datos);
    // Si el JSON no se puede cargar también mostramos un error
    }, function (motivo) {
      mostrarError("No se pudo cargar la noticia", "Error al leer data/noticias.json (" + motivo + "). Abre la web desde un servidor o desde GitHub Pages.");
    });

    // Modo enfoque: oculta todo lo que distrae y deja solo el texto, se activa con una clase en el body
    $("#boton-enfoque").on("click", function () {
      $("body").toggleClass("modo-enfoque");
      var activo = $("body").hasClass("modo-enfoque");
      // aria-pressed indica a los lectores de pantalla si el modo está activado
      $(this).toggleClass("activo", activo).attr("aria-pressed", String(activo));
      $(this).find(".boton__texto").text(activo ? "Salir del modo enfoque" : "Modo enfoque");
      AIPulse.notificar(activo ? "Modo enfoque activado" : "Modo enfoque desactivado", "center_focus_strong");
    });

    // Botones para hacer la letra más pequeña o más grande
    $(".boton-tamano").on("click", function () {
      var cambio = $(this).data("cambio");
      // Nos movemos por la lista de tamaños sin salirnos de sus límites
      tamanoActual = Math.max(0, Math.min(TAMANOS.length - 1, tamanoActual + cambio));
      // El tamaño se guarda en una variable de CSS que usa el cuerpo del artículo
      $("#articulo-cuerpo").css("--tam-texto", TAMANOS[tamanoActual] + "rem");
      // Desactivamos el botón que ya no puede ir más lejos
      $(".boton-tamano[data-cambio='-1']").prop("disabled", tamanoActual === 0);
      $(".boton-tamano[data-cambio='1']").prop("disabled", tamanoActual === TAMANOS.length - 1);
    });

    // Botón de imprimir, el CSS tiene estilos propios para la impresión
    $("#boton-imprimir").on("click", function () {
      window.print();
    });

    // La barra de progreso se recalcula al hacer scroll o cambiar el tamaño de la ventana
    $(window).on("scroll resize", actualizarProgreso);
  });

// Fin de la función, le pasamos jQuery y el objeto AIPulse
})(jQuery, window.AIPulse);
