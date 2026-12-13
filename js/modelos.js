// Página modelos.html: el Model Tracker con su tabla de modelos y la cronología AI Timeline
// La tabla se puede filtrar, buscar y ordenar, y cada hito de la cronología se despliega para ver su detalle

// Modo estricto para detectar errores comunes
"use strict";

// Función que se ejecuta sola, recibe jQuery y el objeto AIPulse
(function ($, AIPulse) {

  // Estado del tracker: los modelos cargados y los filtros y el orden que hay puestos
  var tracker = {
    modelos: [],
    tipo: "todos",
    soloAbiertos: false,
    texto: "",
    campoOrden: "fechaLanzamiento",
    ascendente: false
  };

  // Estado de la cronología: los eventos y la categoría elegida
  var cronologia = { eventos: [], categoria: "todas" };
  // Las noticias hacen falta para conocer los colores de cada categoría
  var datosNoticias = null;

  // Crea los botones de tipo de modelo a partir de los tipos que aparecen en el JSON
  function pintarChipsTracker() {
    // Recorremos los modelos y apuntamos cada tipo una sola vez
    var tipos = [];
    $.each(tracker.modelos, function (indice, modelo) {
      if (tipos.indexOf(modelo.tipo) === -1) {
        tipos.push(modelo.tipo);
      }
    });
    // El primer botón es Todos y empieza activo
    var $chips = $("#chips-tipo-modelo").empty()
      .append($("<button>", { type: "button", "class": "chip chip--sin-punto activo", "data-tipo": "todos", "aria-pressed": "true" }).text("Todos"));
    $.each(tipos, function (indice, tipo) {
      $chips.append($("<button>", { type: "button", "class": "chip chip--sin-punto", "data-tipo": tipo, "aria-pressed": "false" }).text(AIPulse.nombreTipoModelo(tipo)));
    });
  }

  // Dibuja la tabla del tracker aplicando los filtros y el orden actuales
  function actualizarTracker() {
    // Quitamos tildes y mayúsculas del texto buscado para comparar mejor
    var texto = AIPulse.normalizar(tracker.texto);
    // $.grep se queda con los modelos que cumplen a la vez el tipo, los pesos abiertos y el texto
    var lista = $.grep(tracker.modelos, function (m) {
      var textoModelo = AIPulse.normalizar(m.nombre + " " + m.organizacion + " " + m.caracteristica);
      return (tracker.tipo === "todos" || m.tipo === tracker.tipo) &&
        (!tracker.soloAbiertos || m.pesosAbiertos) &&
        (texto === "" || textoModelo.indexOf(texto) !== -1);
    });

    // Ordenamos por la columna elegida, en ascendente o descendente
    lista.sort(function (a, b) {
      var comparacion = String(a[tracker.campoOrden]).localeCompare(String(b[tracker.campoOrden]), "es");
      return tracker.ascendente ? comparacion : -comparacion;
    });

    // Vaciamos la tabla y si no queda ningún modelo mostramos un mensaje
    var $cuerpo = $("#tabla-modelos-cuerpo").empty();
    if (lista.length === 0) {
      $cuerpo.append($("<tr>").append($("<td>", { colspan: 6 }).append(
        AIPulse.crearEstado("vacio", "Ningún modelo coincide con los filtros", "Prueba a quitar la casilla de pesos abiertos o a elegir «Todos»."))));
    }

    // Una fila por modelo
    $.each(lista, function (indice, m) {
      // Celda del nombre con la organización y una etiqueta si sus pesos son abiertos
      var $nombre = $("<td>", { "data-etiqueta": "Modelo" })
        .append($("<span>", { "class": "modelo__nombre" }).text(m.nombre))
        .append($("<span>", { "class": "modelo__org" }).text(m.organizacion));
      if (m.pesosAbiertos) {
        $nombre.append($("<span>", { "class": "pesos-abiertos" }).text("Pesos abiertos"));
      }

      // Celda de enlaces: la noticia relacionada y la fuente oficial si existen
      var $enlaces = $("<td>", { "data-etiqueta": "Fuentes" });
      if (m.noticia) {
        $enlaces.append($("<a>", { href: AIPulse.urlNoticia(m.noticia) }).text("Noticia")).append($("<br>"));
      }
      if (AIPulse.esUrlSegura(m.url)) {
        $enlaces.append($("<a>", { href: m.url, target: "_blank", rel: "noopener noreferrer" }).text("Fuente oficial"));
      }

      // Montamos la fila con todas sus celdas, cada una con data-etiqueta para la vista en móvil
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

    // Contador de modelos que se están mostrando
    $("#contador-modelos").text(lista.length + (lista.length === 1 ? " modelo" : " modelos"));

    // Cabeceras de la tabla: aria-sort indica a los lectores de pantalla qué columna ordena y en qué sentido
    $("#tabla-modelos th[data-campo]").removeAttr("aria-sort").find(".icono").text("unfold_more");
    $("#tabla-modelos th[data-campo='" + tracker.campoOrden + "']")
      .attr("aria-sort", tracker.ascendente ? "ascending" : "descending")
      // La flecha de la columna activa apunta hacia arriba o hacia abajo según el orden
      .find(".icono").text(tracker.ascendente ? "arrow_upward" : "arrow_downward");
  }

  // Enlaza los controles del tracker
  function activarTracker() {
    // Botones de tipo de modelo
    $("#chips-tipo-modelo").on("click", ".chip", function () {
      tracker.tipo = $(this).data("tipo");
      $("#chips-tipo-modelo .chip").removeClass("activo").attr("aria-pressed", "false");
      $(this).addClass("activo").attr("aria-pressed", "true");
      actualizarTracker();
    });

    // Casilla de solo pesos abiertos
    $("#solo-abiertos").on("change", function () {
      tracker.soloAbiertos = $(this).is(":checked");
      actualizarTracker();
    });

    // Buscador del tracker, filtra mientras se escribe
    $("#buscar-modelo").on("input", function () {
      tracker.texto = String($(this).val()).trim();
      actualizarTracker();
    });

    // Botones de las cabeceras para ordenar
    $("#tabla-modelos").on("click", "th[data-campo] button", function () {
      var campo = $(this).closest("th").data("campo");
      // Si se pulsa la misma columna se invierte el orden
      if (tracker.campoOrden === campo) {
        tracker.ascendente = !tracker.ascendente;
      // Si es otra columna se ordena por ella, las fechas empiezan de la más nueva y el resto de la A a la Z
      } else {
        tracker.campoOrden = campo;
        tracker.ascendente = campo !== "fechaLanzamiento";
      }
      actualizarTracker();
    });
  }

  // Dibuja la cronología completa con separadores por mes
  function pintarCronologia() {
    var $lista = $("#cronologia").empty();
    var mesActual = "";
    var mostrados = 0;

    // Ordenamos los eventos de más antiguo a más reciente
    var eventos = cronologia.eventos.slice().sort(function (a, b) {
      return a.fecha.localeCompare(b.fecha);
    });

    // Recorremos los eventos aplicando el filtro de categoría
    $.each(eventos, function (indice, evento) {

      // El filtro Previstos solo deja pasar los eventos que aún no han ocurrido
      if (cronologia.categoria === "previstos" && evento.estado !== "previsto") {
        return;
      }
      if (cronologia.categoria !== "todas" && cronologia.categoria !== "previstos" && evento.categoria !== cronologia.categoria) {
        return;
      }

      // Cada vez que cambia el mes añadimos un separador con su nombre
      var mes = AIPulse.mesAnio(evento.fecha);
      if (mes !== mesActual) {
        mesActual = mes;
        $lista.append($("<li>", { "class": "cronologia__mes", "aria-hidden": "true" }).text(mes));
      }

      // Cada hito tiene un detalle desplegable con un id único para enlazarlo con su botón
      var categoria = AIPulse.obtenerCategoria(datosNoticias, evento.categoria);
      var idDetalle = "evento-detalle-" + indice;

      // El detalle lleva la descripción y los enlaces a la noticia y a la fuente oficial
      var $detalle = $("<div>", { "class": "evento__detalle", id: idDetalle })
        .append($("<p>").text(evento.descripcion));
      var $enlaces = $("<div>", { "class": "evento__enlaces" });
      if (evento.noticia) {
        $enlaces.append($("<a>", { "class": "boton boton--pequeno", href: AIPulse.urlNoticia(evento.noticia) }).text("Leer la noticia"));
      }
      if (AIPulse.esUrlSegura(evento.url)) {
        $enlaces.append($("<a>", { "class": "boton boton--pequeno boton--fantasma", href: evento.url, target: "_blank", rel: "noopener noreferrer" }).text("Fuente oficial"));
      }
      $detalle.append($enlaces);

      // Título del hito, si todavía no ha ocurrido se marca como Previsto
      var $titulo = $("<span>", { "class": "evento__titulo" }).text(evento.titulo);
      if (evento.estado === "previsto") {
        $titulo.append(document.createTextNode(" ")).append($("<span>", { "class": "estado-evento" }).text("· Previsto"));
      }

      // El hito es un botón con aria-expanded y aria-controls para que sea accesible al desplegarlo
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

    // Si no hay hitos en esa categoría lo decimos
    if (mostrados === 0) {
      $lista.append($("<li>").append(AIPulse.crearEstado("vacio", "No hay hitos en esta categoría", "Elige otra categoría.")));
    }
  }

  // Crea los filtros de la cronología y enlaza sus eventos
  function activarCronologia() {
    // Opciones: todos los hitos, una por categoría y los previstos
    var opciones = [{ id: "todas", nombre: "Todos los hitos", color: "#545454" }]
      .concat(datosNoticias.categorias)
      .concat([{ id: "previstos", nombre: "Previstos", color: "#9A5B00" }]);
    var $chips = $("#chips-cronologia").empty();
    $.each(opciones, function (indice, opcion) {
      $chips.append($("<button>", { type: "button", "class": "chip" + (indice === 0 ? " activo" : ""), "data-categoria": opcion.id, "aria-pressed": String(indice === 0) })
        .css("--cat", opcion.color).text(opcion.nombre));
    });

    // Al elegir una categoría redibujamos la cronología y el botón global vuelve a Desplegar todo
    $chips.on("click", ".chip", function () {
      cronologia.categoria = $(this).data("categoria");
      $chips.find(".chip").removeClass("activo").attr("aria-pressed", "false");
      $(this).addClass("activo").attr("aria-pressed", "true");
      pintarCronologia();
      $("#expandir-todo").data("abierto", false).find(".boton__texto").text("Desplegar todo");
    });

    // Al pulsar un hito se despliega o se pliega su detalle con slideToggle
    $("#cronologia").on("click", ".evento__boton", function () {
      var $evento = $(this).closest(".evento");
      $evento.toggleClass("abierto");
      $(this).attr("aria-expanded", String($evento.hasClass("abierto")));
      $evento.find(".evento__detalle").stop(true, true).slideToggle(220);
    });

    // Botón para desplegar o plegar todos los hitos a la vez con slideDown y slideUp
    $("#expandir-todo").on("click", function () {
      // Guardamos con data si ahora está todo abierto o no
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

  // Cuando el HTML está listo arrancamos la página, solo en modelos.html
  $(function () {
    if ($("body").data("pagina") !== "modelos") {
      return;
    }

    // Cargamos los modelos y montamos el tracker
    AIPulse.cargarJSON("modelos", function (datos) {
      tracker.modelos = datos.modelos;
      // La nota y la fecha de actualización también vienen del JSON
      $("#nota-modelos").text(datos.nota);
      $("#actualizado-modelos").text(AIPulse.formatearFecha(datos.actualizado));
      pintarChipsTracker();
      activarTracker();
      actualizarTracker();
    // Si falla mostramos el error dentro de la tabla
    }, function (motivo) {
      $("#tabla-modelos-cuerpo").html($("<tr>").append($("<td>", { colspan: 6 }).append(
        AIPulse.crearEstado("error", "No se pudo cargar el Model Tracker", "Error al leer data/modelos.json (" + motivo + ")."))));
    });

    // Para la cronología necesitamos primero las noticias, por sus categorías, y después el timeline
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

// Fin de la función, le pasamos jQuery y el objeto AIPulse
})(jQuery, window.AIPulse);
