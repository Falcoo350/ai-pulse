/* =====================================================================
   AI PULSE · modelos.js
   ---------------------------------------------------------------------
   Página modelos.html, con dos herramientas generadas desde JSON:
     1. MODEL TRACKER (data/modelos.json): tabla de modelos con filtros
        por tipo, casilla de "pesos abiertos", buscador y ordenación al
        hacer clic en las cabeceras de la tabla.
     2. AI TIMELINE (data/timeline.json): cronología vertical agrupada
        por meses; cada hito se despliega con slideToggle() de jQuery y
        puede filtrarse por categoría o por hitos previstos.
   ===================================================================== */

"use strict";

(function ($, AIPulse) {

  /* Estado del Model Tracker */
  var tracker = {
    modelos: [],
    tipo: "todos",
    soloAbiertos: false,
    texto: "",
    campoOrden: "fechaLanzamiento",
    ascendente: false
  };

  /* Estado de la cronología */
  var cronologia = { eventos: [], categoria: "todas" };
  var datosNoticias = null;   // Para obtener nombres y colores de categoría


  /* -------------------------------------------------------------------
     1. MODEL TRACKER
     ------------------------------------------------------------------- */

  /**
   * Crea los chips de tipo a partir de los tipos presentes en el JSON.
   * @returns {void}
   */
  function pintarChipsTracker() {
    var tipos = [];
    $.each(tracker.modelos, function (indice, modelo) {
      if (tipos.indexOf(modelo.tipo) === -1) {
        tipos.push(modelo.tipo);
      }
    });
    var $chips = $("#chips-tipo-modelo").empty()
      .append($("<button>", { type: "button", "class": "chip chip--sin-punto activo", "data-tipo": "todos", "aria-pressed": "true" }).text("Todos"));
    $.each(tipos, function (indice, tipo) {
      $chips.append($("<button>", { type: "button", "class": "chip chip--sin-punto", "data-tipo": tipo, "aria-pressed": "false" }).text(AIPulse.nombreTipoModelo(tipo)));
    });
  }

  /**
   * Filtra, ordena y dibuja las filas de la tabla de modelos.
   * @returns {void}
   */
  function actualizarTracker() {
    var texto = AIPulse.normalizar(tracker.texto);
    var lista = $.grep(tracker.modelos, function (m) {
      var textoModelo = AIPulse.normalizar(m.nombre + " " + m.organizacion + " " + m.caracteristica);
      return (tracker.tipo === "todos" || m.tipo === tracker.tipo) &&
        (!tracker.soloAbiertos || m.pesosAbiertos) &&
        (texto === "" || textoModelo.indexOf(texto) !== -1);
    });

    // Ordenación por el campo elegido; localeCompare respeta el alfabeto español
    lista.sort(function (a, b) {
      var comparacion = String(a[tracker.campoOrden]).localeCompare(String(b[tracker.campoOrden]), "es");
      return tracker.ascendente ? comparacion : -comparacion;
    });

    var $cuerpo = $("#tabla-modelos-cuerpo").empty();
    if (lista.length === 0) {
      $cuerpo.append($("<tr>").append($("<td>", { colspan: 6 }).append(
        AIPulse.crearEstado("vacio", "Ningún modelo coincide con los filtros", "Prueba a quitar la casilla de pesos abiertos o a elegir «Todos»."))));
    }

    $.each(lista, function (indice, m) {
      var $nombre = $("<td>", { "data-etiqueta": "Modelo" })
        .append($("<span>", { "class": "modelo__nombre" }).text(m.nombre))
        .append($("<span>", { "class": "modelo__org" }).text(m.organizacion));
      if (m.pesosAbiertos) {
        $nombre.append($("<span>", { "class": "pesos-abiertos" }).text("● Pesos abiertos"));
      }

      var $enlaces = $("<td>", { "data-etiqueta": "Fuentes" });
      if (m.noticia) {
        $enlaces.append($("<a>", { href: AIPulse.urlNoticia(m.noticia) }).text("Noticia")).append($("<br>"));
      }
      if (AIPulse.esUrlSegura(m.url)) {
        $enlaces.append($("<a>", { href: m.url, target: "_blank", rel: "noopener noreferrer" }).text("Fuente oficial ↗"));
      }

      $cuerpo.append(
        $("<tr>")
          .append($nombre)
          .append($("<td>", { "data-etiqueta": "Lanzamiento", "class": "modelo__fecha" }).text(AIPulse.formatearFecha(m.fechaLanzamiento, "corta")))
          .append($("<td>", { "data-etiqueta": "Tipo" }).append($("<span>", { "class": "tipo-modelo" }).text(AIPulse.nombreTipoModelo(m.tipo))).append($("<br>")).append($("<small>").text(m.acceso)))
          .append($("<td>", { "data-etiqueta": "Características" }).text(m.caracteristica))
          .append($("<td>", { "data-etiqueta": "Dato clave", "class": "modelo__dato" }).text(m.dato))
          .append($enlaces)
      );
    });

    $("#contador-modelos").text(lista.length + (lista.length === 1 ? " modelo" : " modelos"));

    // aria-sort indica a los lectores de pantalla qué columna ordena la tabla
    $("#tabla-modelos th[data-campo]").removeAttr("aria-sort").find(".icono").text("unfold_more");
    $("#tabla-modelos th[data-campo='" + tracker.campoOrden + "']")
      .attr("aria-sort", tracker.ascendente ? "ascending" : "descending")
      .find(".icono").text(tracker.ascendente ? "arrow_upward" : "arrow_downward");
  }

  /**
   * Eventos del Model Tracker.
   * @returns {void}
   */
  function activarTracker() {
    $("#chips-tipo-modelo").on("click", ".chip", function () {
      tracker.tipo = $(this).data("tipo");
      $("#chips-tipo-modelo .chip").removeClass("activo").attr("aria-pressed", "false");
      $(this).addClass("activo").attr("aria-pressed", "true");
      actualizarTracker();
    });

    $("#solo-abiertos").on("change", function () {
      tracker.soloAbiertos = $(this).is(":checked");
      actualizarTracker();
    });

    $("#buscar-modelo").on("input", function () {
      tracker.texto = String($(this).val()).trim();
      actualizarTracker();
    });

    // Clic en una cabecera: ordena por esa columna o invierte el orden
    $("#tabla-modelos").on("click", "th[data-campo] button", function () {
      var campo = $(this).closest("th").data("campo");
      if (tracker.campoOrden === campo) {
        tracker.ascendente = !tracker.ascendente;
      } else {
        tracker.campoOrden = campo;
        tracker.ascendente = campo !== "fechaLanzamiento";   // Fechas: más recientes primero
      }
      actualizarTracker();
    });
  }


  /* -------------------------------------------------------------------
     2. AI TIMELINE
     ------------------------------------------------------------------- */

  /**
   * Dibuja la cronología agrupada por meses, aplicando el filtro activo.
   * @returns {void}
   */
  function pintarCronologia() {
    var $lista = $("#cronologia").empty();
    var mesActual = "";
    var mostrados = 0;

    var eventos = cronologia.eventos.slice().sort(function (a, b) {
      return a.fecha.localeCompare(b.fecha);
    });

    $.each(eventos, function (indice, evento) {
      // Filtro: "previstos" o una categoría concreta
      if (cronologia.categoria === "previstos" && evento.estado !== "previsto") {
        return;
      }
      if (cronologia.categoria !== "todas" && cronologia.categoria !== "previstos" && evento.categoria !== cronologia.categoria) {
        return;
      }

      // Encabezado de mes cuando cambia el mes del evento
      var mes = AIPulse.mesAnio(evento.fecha);
      if (mes !== mesActual) {
        mesActual = mes;
        $lista.append($("<li>", { "class": "cronologia__mes", "aria-hidden": "true" }).text(mes));
      }

      var categoria = AIPulse.obtenerCategoria(datosNoticias, evento.categoria);
      var idDetalle = "evento-detalle-" + indice;

      var $detalle = $("<div>", { "class": "evento__detalle", id: idDetalle })
        .append($("<p>").text(evento.descripcion));
      var $enlaces = $("<div>", { "class": "evento__enlaces" });
      if (evento.noticia) {
        $enlaces.append($("<a>", { "class": "boton boton--pequeno", href: AIPulse.urlNoticia(evento.noticia) }).text("Leer la noticia"));
      }
      if (AIPulse.esUrlSegura(evento.url)) {
        $enlaces.append($("<a>", { "class": "boton boton--pequeno boton--fantasma", href: evento.url, target: "_blank", rel: "noopener noreferrer" }).text("Fuente oficial ↗"));
      }
      $detalle.append($enlaces);

      var $titulo = $("<span>", { "class": "evento__titulo" }).text(evento.titulo);
      if (evento.estado === "previsto") {
        $titulo.append(document.createTextNode(" ")).append($("<span>", { "class": "estado-evento" }).text("· Previsto"));
      }

      $lista.append(
        $("<li>", { "class": "evento" + (evento.estado === "previsto" ? " evento--previsto" : "") }).css("--cat", categoria.color)
          .append(
            $("<button>", { type: "button", "class": "evento__boton", "aria-expanded": "false", "aria-controls": idDetalle })
              .append($("<time>", { "class": "evento__fecha", datetime: evento.fecha }).text(AIPulse.formatearFecha(evento.fecha, "corta")))
              .append($titulo)
              .append($("<span>", { "class": "icono evento__flecha", "aria-hidden": "true" }).text("expand_more"))
          )
          .append($detalle)
      );
      mostrados++;
    });

    if (mostrados === 0) {
      $lista.append($("<li>").append(AIPulse.crearEstado("vacio", "No hay hitos en esta categoría", "Elige otra categoría.")));
    }
  }

  /**
   * Crea los chips de la cronología y asocia sus eventos.
   * @returns {void}
   */
  function activarCronologia() {
    var opciones = [{ id: "todas", nombre: "Todos los hitos", color: "#64748B" }]
      .concat(datosNoticias.categorias)
      .concat([{ id: "previstos", nombre: "Previstos", color: "#F5B83D" }]);
    var $chips = $("#chips-cronologia").empty();
    $.each(opciones, function (indice, opcion) {
      $chips.append($("<button>", { type: "button", "class": "chip" + (indice === 0 ? " activo" : ""), "data-categoria": opcion.id, "aria-pressed": String(indice === 0) })
        .css("--cat", opcion.color).text(opcion.nombre));
    });

    $chips.on("click", ".chip", function () {
      cronologia.categoria = $(this).data("categoria");
      $chips.find(".chip").removeClass("activo").attr("aria-pressed", "false");
      $(this).addClass("activo").attr("aria-pressed", "true");
      pintarCronologia();
      $("#expandir-todo").data("abierto", false).find(".boton__texto").text("Desplegar todo");
    });

    // Desplegar / plegar un hito (slideToggle) y actualizar aria-expanded
    $("#cronologia").on("click", ".evento__boton", function () {
      var $evento = $(this).closest(".evento");
      $evento.toggleClass("abierto");
      $(this).attr("aria-expanded", String($evento.hasClass("abierto")));
      $evento.find(".evento__detalle").stop(true, true).slideToggle(220);
    });

    // Desplegar o plegar todos a la vez
    $("#expandir-todo").on("click", function () {
      var abrir = !$(this).data("abierto");
      $(this).data("abierto", abrir).find(".boton__texto").text(abrir ? "Plegar todo" : "Desplegar todo");
      $(".evento").toggleClass("abierto", abrir);
      $(".evento__boton").attr("aria-expanded", String(abrir));
      if (abrir) {
        $(".evento__detalle").slideDown(220);
      } else {
        $(".evento__detalle").slideUp(220);
      }
    });
  }


  /* Inicio: solo en modelos.html */
  $(function () {
    if ($("body").data("pagina") !== "modelos") {
      return;
    }

    AIPulse.cargarJSON("modelos", function (datos) {
      tracker.modelos = datos.modelos;
      $("#nota-modelos").text(datos.nota);
      $("#actualizado-modelos").text(AIPulse.formatearFecha(datos.actualizado));
      pintarChipsTracker();
      activarTracker();
      actualizarTracker();
    }, function (motivo) {
      $("#tabla-modelos-cuerpo").html($("<tr>").append($("<td>", { colspan: 6 }).append(
        AIPulse.crearEstado("error", "No se pudo cargar el Model Tracker", "Error al leer data/modelos.json (" + motivo + ")."))));
    });

    // La cronología necesita también noticias.json (colores de categoría)
    AIPulse.cargarJSON("noticias", function (noticias) {
      datosNoticias = noticias;
      AIPulse.cargarJSON("timeline", function (datos) {
        cronologia.eventos = datos.eventos;
        activarCronologia();
        pintarCronologia();
      }, function (motivo) {
        $("#cronologia").html($("<li>").append(AIPulse.crearEstado("error", "No se pudo cargar la cronología", "Error al leer data/timeline.json (" + motivo + ").")));
      });
    });
  });

})(jQuery, window.AIPulse);
