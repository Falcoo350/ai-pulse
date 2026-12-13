// Mapa de AI Radar con la librería Leaflet: coloca en el mapa las empresas, centros e instituciones de data/ubicaciones.json
// Al lado del mapa hay un listado con los mismos lugares, así la información sigue disponible aunque el mapa no cargue

// Modo estricto para detectar errores comunes
"use strict";

// Función que se ejecuta sola, recibe jQuery y el objeto AIPulse
(function ($, AIPulse) {

  // Aquí guardaremos el mapa de Leaflet una vez creado
  var mapa = null;
  // Marcadores del mapa guardados por el id de cada lugar, así los encontramos al pulsar en el listado
  var marcadores = {};
  // Centro y zoom con los que arranca el mapa, se ve el mundo entero
  var VISTA_INICIAL = { centro: [28, 10], zoom: 2 };

  // Crea el mapa siguiendo los pasos vistos en clase: L.map, setView y una capa de teselas
  function crearMapa() {

    // Si Leaflet no ha cargado, por ejemplo sin Internet, avisamos y dejamos solo el listado
    if (typeof L === "undefined") {
      $("#mapa-aviso").css("display", "flex").text("No se pudo cargar la biblioteca de mapas. Usa el listado de ubicaciones.");
      return false;
    }

    // Creamos el mapa dentro del div con id map, la rueda del ratón empieza desactivada para no atrapar el scroll de la página
    mapa = L.map("map", { scrollWheelZoom: false, worldCopyJump: true, minZoom: 2 })
      // setView coloca el centro y el nivel de zoom iniciales
      .setView(VISTA_INICIAL.centro, VISTA_INICIAL.zoom);

    // La rueda del ratón se activa cuando el usuario hace clic en el mapa
    mapa.on("click", function () {
      mapa.scrollWheelZoom.enable();
    });

    // Capa de teselas de OpenStreetMap, son las imágenes del mapa
    var teselas = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      // La atribución a OpenStreetMap es obligatoria por su licencia
      attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a>"
    }).addTo(mapa);

    // Si alguna tesela no carga avisamos una sola vez para no llenar la pantalla de mensajes
    var avisado = false;
    teselas.on("tileerror", function () {
      if (!avisado) {
        avisado = true;
        AIPulse.notificar("No se pudieron cargar las teselas del mapa. Consulta el listado.", "wifi_off");
      }
    });
    // Devolvemos true para indicar que el mapa se ha creado
    return true;
  }

  // Construye el contenido de la ventana emergente de cada marcador
  function crearPopup(lugar, nombreTipo) {
    // Leaflet recibe esta ventana como HTML, por eso cada dato pasa antes por escaparHTML para que no se pueda inyectar código
    var html = "<span class=\"popup__tipo\">" + AIPulse.escaparHTML(nombreTipo) + "</span>" +
      "<h3>" + AIPulse.escaparHTML(lugar.nombre) + "</h3>" +
      "<div>" + AIPulse.escaparHTML(lugar.ciudad) + "</div>" +
      "<p>" + AIPulse.escaparHTML(lugar.descripcion) + "</p>";
    // Si el lugar tiene una noticia relacionada añadimos el enlace
    if (lugar.noticia) {
      html += "<a href=\"" + AIPulse.urlNoticia(lugar.noticia) + "\">Leer la noticia relacionada</a><br>";
    }
    // El enlace a la web oficial solo se añade si es una dirección segura
    if (AIPulse.esUrlSegura(lugar.url)) {
      html += "<a href=\"" + AIPulse.escaparHTML(lugar.url) + "\" target=\"_blank\" rel=\"noopener noreferrer\">Web oficial</a>";
    }
    return html;
  }

  // Coloca los marcadores en el mapa y rellena la leyenda y el listado
  function pintarUbicaciones(datos) {
    // Puede que no haya mapa si Leaflet falló, en ese caso solo hacemos el listado
    var hayMapa = mapa !== null;
    var iconos = {};
    var nombresTipo = {};

    // Icono propio para los marcadores creado con L.Icon.extend: tamaño, punto de anclaje y posición de la ventana emergente
    if (hayMapa) {
      var IconoRadar = L.Icon.extend({
        options: {
          iconSize: [32, 38],
          iconAnchor: [16, 38],
          popupAnchor: [0, -34]
        }
      });
      // Un icono por cada tipo de lugar, cada uno con su color
      $.each(datos.tipos, function (indice, tipo) {
        iconos[tipo.id] = new IconoRadar({ iconUrl: tipo.icono });
      });
    }

    // Leyenda con una casilla por tipo para mostrar u ocultar esos lugares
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

    // Recorremos todas las ubicaciones del JSON
    var $lista = $("#lista-ubicaciones").empty();
    datos.ubicaciones.forEach(function (lugar) {

      // Comprobamos que las coordenadas son números válidos antes de usarlas
      if (typeof lugar.lat !== "number" || typeof lugar.lon !== "number" ||
          Math.abs(lugar.lat) > 90 || Math.abs(lugar.lon) > 180) {
        console.warn("[AI PULSE] Coordenadas no válidas en " + lugar.id);
        return;
      }

      // Creamos el marcador con L.marker, su icono, su texto accesible y su ventana emergente
      if (hayMapa) {
        marcadores[lugar.id] = L.marker([lugar.lat, lugar.lon], {
          icon: iconos[lugar.tipo],
          title: lugar.nombre,
          alt: lugar.nombre + " (" + nombresTipo[lugar.tipo] + ")"
        }).addTo(mapa).bindPopup(crearPopup(lugar, nombresTipo[lugar.tipo]));
        // Guardamos su tipo para poder filtrarlo desde la leyenda
        marcadores[lugar.id].tipo = lugar.tipo;
      }

      // Añadimos el lugar al listado como un botón que guarda sus coordenadas en atributos data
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

    // Escribimos cuántas ubicaciones hay
    $("#total-ubicaciones").text(datos.ubicaciones.length);
  }

  // Enlaza los eventos del listado, la leyenda y el botón de vista general
  function activarEventos() {

    // Al pulsar un lugar del listado lo marcamos como activo, centramos el mapa en él y abrimos su ventana
    $("#lista-ubicaciones").on("click", ".ubicacion", function () {
      var $boton = $(this);
      $(".ubicacion").removeClass("activa");
      $boton.addClass("activa");
      if (mapa) {
        // setView con zoom 9 acerca el mapa a la ciudad
        mapa.setView([$boton.data("lat"), $boton.data("lon")], 9);
        marcadores[$boton.data("id")].openPopup();

        // En pantallas pequeñas el mapa está arriba, así que bajamos hasta él para que se vea el resultado
        if ($(window).width() <= 1024) {
          $("html, body").animate({ scrollTop: $("#map").offset().top - 90 }, 350);
        }
      }
    });

    // Al marcar o desmarcar un tipo en la leyenda se muestran u ocultan sus lugares en el listado y en el mapa
    $("#leyenda").on("change", ".filtro-tipo-radar", function () {
      var tipo = $(this).val();
      var visible = $(this).is(":checked");
      $("#lista-ubicaciones li[data-tipo='" + tipo + "']").toggle(visible);
      if (mapa) {
        // Recorremos los marcadores y añadimos o quitamos del mapa los de ese tipo con addTo y removeLayer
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

    // Botón de vista general: cierra la ventana abierta y vuelve al centro y zoom iniciales
    $("#vista-general").on("click", function () {
      $(".ubicacion").removeClass("activa");
      if (mapa) {
        mapa.closePopup();
        mapa.setView(VISTA_INICIAL.centro, VISTA_INICIAL.zoom);
      }
    });
  }

  // Cuando el HTML está listo arrancamos AI Radar, solo en radar.html
  $(function () {
    if ($("body").data("pagina") !== "radar") {
      return;
    }
    // Primero el mapa, luego los eventos y por último los datos por AJAX
    crearMapa();
    activarEventos();
    AIPulse.cargarJSON("ubicaciones", pintarUbicaciones, function (motivo) {
      $("#lista-ubicaciones").html(AIPulse.crearEstado("error", "No se pudieron cargar las ubicaciones", "Error al leer data/ubicaciones.json (" + motivo + ")."));
    });
  });

// Fin de la función, le pasamos jQuery y el objeto AIPulse
})(jQuery, window.AIPulse);
