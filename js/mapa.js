/* =====================================================================
   AI PULSE · mapa.js
   ---------------------------------------------------------------------
   AI Radar (radar.html): mapa interactivo con Leaflet y OpenStreetMap.
   Sigue los ejemplos de clase (UAX – IWI 2026.pdf):
     · Ejemplo 1: L.map('map').setView([lat, lon], zoom) y L.tileLayer
       con la atribución de OpenStreetMap (p. 2).
     · Ejemplo 2c: marcadores creados recorriendo un array de objetos
       con latitud y longitud (p. 3).
     · Ejemplo 3b: iconos propios con L.Icon.extend (p. 4-5).
     · Ejemplo 4: ventanas emergentes con bindPopup() (p. 5).

   Los datos proceden de data/ubicaciones.json (cargado con AJAX).
   Además del mapa, se genera un LISTADO alternativo accesible que
   funciona aunque el mapa o las teselas no puedan cargarse.
   ===================================================================== */

"use strict";

(function ($, AIPulse) {

  var mapa = null;            // Objeto L.map
  var marcadores = {};        // Diccionario id de ubicación → marcador de Leaflet
  var VISTA_INICIAL = { centro: [28, 10], zoom: 2 };

  /**
   * Crea el mapa y la capa de teselas de OpenStreetMap.
   * @returns {boolean} true si Leaflet está disponible y el mapa se ha creado.
   */
  function crearMapa() {
    // Si la biblioteca no se ha cargado, se informa y se usa solo el listado
    if (typeof L === "undefined") {
      $("#mapa-aviso").css("display", "flex").text("No se pudo cargar la biblioteca de mapas. Usa el listado de ubicaciones.");
      return false;
    }

    mapa = L.map("map", { scrollWheelZoom: false, worldCopyJump: true, minZoom: 2 })
      .setView(VISTA_INICIAL.centro, VISTA_INICIAL.zoom);

    // El zoom con la rueda solo se activa tras hacer clic en el mapa,
    // para no "atrapar" el desplazamiento de la página
    mapa.on("click", function () {
      mapa.scrollWheelZoom.enable();
    });

    var teselas = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a>"
    }).addTo(mapa);

    // Si las teselas fallan (sin conexión), se avisa una sola vez
    var avisado = false;
    teselas.on("tileerror", function () {
      if (!avisado) {
        avisado = true;
        AIPulse.notificar("No se pudieron cargar las teselas del mapa. Consulta el listado.", "wifi_off");
      }
    });
    return true;
  }

  /**
   * Genera el HTML de la ventana emergente de una ubicación.
   * bindPopup() necesita una cadena HTML, por lo que todos los textos se
   * escapan con AIPulse.escaparHTML() como medida de seguridad.
   * @param {Object} lugar Ubicación de ubicaciones.json.
   * @param {string} nombreTipo Nombre legible del tipo.
   * @returns {string} HTML de la ventana emergente.
   */
  function crearPopup(lugar, nombreTipo) {
    var html = "<span class=\"popup__tipo\">" + AIPulse.escaparHTML(nombreTipo) + "</span>" +
      "<h3>" + AIPulse.escaparHTML(lugar.nombre) + "</h3>" +
      "<div>" + AIPulse.escaparHTML(lugar.ciudad) + "</div>" +
      "<p>" + AIPulse.escaparHTML(lugar.descripcion) + "</p>";
    if (lugar.noticia) {
      html += "<a href=\"" + AIPulse.urlNoticia(lugar.noticia) + "\">Leer la noticia relacionada</a><br>";
    }
    if (AIPulse.esUrlSegura(lugar.url)) {
      html += "<a href=\"" + AIPulse.escaparHTML(lugar.url) + "\" target=\"_blank\" rel=\"noopener noreferrer\">Web oficial</a>";
    }
    return html;
  }

  /**
   * Crea los marcadores, la leyenda con filtros y el listado alternativo.
   * @param {Object} datos Objeto de ubicaciones.json.
   * @returns {void}
   */
  function pintarUbicaciones(datos) {
    var hayMapa = mapa !== null;
    var iconos = {};
    var nombresTipo = {};

    // Icono propio por tipo, como en el ejemplo 3b de clase
    if (hayMapa) {
      var IconoRadar = L.Icon.extend({
        options: {
          iconSize: [32, 38],      // Tamaño del icono
          iconAnchor: [16, 38],    // Punto del icono que coincide con la coordenada
          popupAnchor: [0, -34]    // Desde dónde se abre la ventana emergente
        }
      });
      $.each(datos.tipos, function (indice, tipo) {
        iconos[tipo.id] = new IconoRadar({ iconUrl: tipo.icono });
      });
    }

    // Leyenda: una casilla por tipo para mostrar u ocultar sus marcadores
    var $leyenda = $("#leyenda").empty();
    $.each(datos.tipos, function (indice, tipo) {
      nombresTipo[tipo.id] = tipo.nombre;
      $leyenda.append(
        $("<label>")
          .append($("<input>", { type: "checkbox", checked: true, value: tipo.id, "class": "filtro-tipo-radar" }))
          .append($("<img>", { src: tipo.icono, alt: "" }).attr({ width: 16, height: 20 }))
          .append($("<span>").text(tipo.nombre))
      );
    });

    // Recorrido del array de objetos (ejemplo 2c de clase): un marcador y
    // un elemento de lista por ubicación
    var $lista = $("#lista-ubicaciones").empty();
    datos.ubicaciones.forEach(function (lugar) {
      // Validación de coordenadas antes de crear el marcador
      if (typeof lugar.lat !== "number" || typeof lugar.lon !== "number" ||
          Math.abs(lugar.lat) > 90 || Math.abs(lugar.lon) > 180) {
        console.warn("[AI PULSE] Coordenadas no válidas en " + lugar.id);
        return;
      }

      if (hayMapa) {
        marcadores[lugar.id] = L.marker([lugar.lat, lugar.lon], {
          icon: iconos[lugar.tipo],
          title: lugar.nombre,
          alt: lugar.nombre + " (" + nombresTipo[lugar.tipo] + ")"
        }).addTo(mapa).bindPopup(crearPopup(lugar, nombresTipo[lugar.tipo]));
        marcadores[lugar.id].tipo = lugar.tipo;
      }

      $lista.append(
        $("<li>", { "data-tipo": lugar.tipo }).append(
          $("<button>", { type: "button", "class": "ubicacion", "data-id": lugar.id, "data-lat": lugar.lat, "data-lon": lugar.lon })
            .append($("<img>", { src: AIPulse.buscarPorId(datos.tipos, lugar.tipo).icono, alt: "" }).attr({ width: 20, height: 24 }))
            .append($("<span>")
              .append($("<span>", { "class": "ubicacion__nombre" }).text(lugar.nombre))
              .append($("<span>", { "class": "ubicacion__ciudad" }).text(lugar.ciudad + " · " + nombresTipo[lugar.tipo])))
        )
      );
    });

    $("#total-ubicaciones").text(datos.ubicaciones.length);
  }

  /**
   * Asocia los eventos del listado, la leyenda y el botón de vista general.
   * @returns {void}
   */
  function activarEventos() {
    // Clic en una ubicación del listado: centra el mapa y abre su ventana
    $("#lista-ubicaciones").on("click", ".ubicacion", function () {
      var $boton = $(this);
      $(".ubicacion").removeClass("activa");
      $boton.addClass("activa");
      if (mapa) {
        mapa.setView([$boton.data("lat"), $boton.data("lon")], 9);
        marcadores[$boton.data("id")].openPopup();
        // En móvil, se desplaza la página hasta el mapa
        if ($(window).width() <= 1024) {
          $("html, body").animate({ scrollTop: $("#map").offset().top - 90 }, 350);
        }
      }
    });

    // Casillas de la leyenda: muestran u ocultan marcadores y elementos del listado
    $("#leyenda").on("change", ".filtro-tipo-radar", function () {
      var tipo = $(this).val();
      var visible = $(this).is(":checked");
      $("#lista-ubicaciones li[data-tipo='" + tipo + "']").toggle(visible);
      if (mapa) {
        for (var id in marcadores) {
          if (marcadores[id].tipo === tipo) {
            if (visible) {
              marcadores[id].addTo(mapa);
            } else {
              mapa.removeLayer(marcadores[id]);
            }
          }
        }
      }
    });

    // Volver a la vista mundial
    $("#vista-general").on("click", function () {
      $(".ubicacion").removeClass("activa");
      if (mapa) {
        mapa.closePopup();
        mapa.setView(VISTA_INICIAL.centro, VISTA_INICIAL.zoom);
      }
    });
  }

  /* Inicio: solo en radar.html */
  $(function () {
    if ($("body").data("pagina") !== "radar") {
      return;
    }
    crearMapa();
    activarEventos();
    AIPulse.cargarJSON("ubicaciones", pintarUbicaciones, function (motivo) {
      $("#lista-ubicaciones").html(AIPulse.crearEstado("error", "No se pudieron cargar las ubicaciones", "Error al leer data/ubicaciones.json (" + motivo + ")."));
    });
  });

})(jQuery, window.AIPulse);
