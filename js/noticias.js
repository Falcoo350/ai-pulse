/* =====================================================================
   AI PULSE · noticias.js
   ---------------------------------------------------------------------
   Lógica de la PORTADA (index.html). A partir de los archivos JSON,
   cargados con AJAX mediante AIPulse.cargarJSON() (js/main.js), genera
   dinámicamente con jQuery:
     1. La franja de última hora (ticker).
     2. La noticia principal, las laterales y la fila de destacadas.
     3. El explorador de noticias con búsqueda, filtros, orden, cambio
        de vista y botón "Mostrar más" (usa js/filtros.js).
     4. La sección de investigación destacada.
     5. El avance del Model Tracker (data/modelos.json).
     6. Las cifras de AI Radar (data/ubicaciones.json).
     7. La cronología reciente (data/timeline.json).
     8. La lista de fuentes originales.

   Ninguna noticia está escrita en el HTML: añadir o modificar una
   noticia en data/noticias.json actualiza la portada automáticamente.
   ===================================================================== */

"use strict";

(function ($, AIPulse) {

  /* Número de tarjetas que muestra el explorador en cada tanda */
  var TAMANO_TANDA = 6;

  /* Estado del explorador: objeto con los criterios activos */
  var estado = {
    categoria: "todas",
    texto: "",
    tipo: "todos",
    orden: "recientes",
    visibles: TAMANO_TANDA
  };

  var datosNoticias = null;   // Objeto completo de noticias.json una vez cargado


  /* -------------------------------------------------------------------
     COMPONENTE REUTILIZABLE: TARJETA DE NOTICIA
     ------------------------------------------------------------------- */

  /**
   * Crea la tarjeta de una noticia como elemento jQuery.
   * Todo el texto se inserta con .text(), nunca como HTML.
   * @param {Object} noticia  Noticia de noticias.json.
   * @param {Object} [opciones] Opciones de presentación:
   *   - variante {string}  "grande", "horizontal" o "compacta".
   *   - numero   {number}  Número de orden (solo variante compacta).
   *   - resumen  {boolean} Mostrar subtítulo (true por defecto).
   *   - busqueda {string}  Texto buscado, para resaltarlo en el titular.
   * @returns {jQuery} <article class="tarjeta">...</article>
   */
  AIPulse.crearTarjeta = function (noticia, opciones) {
    opciones = opciones || {};
    var categoria = AIPulse.obtenerCategoria(datosNoticias, noticia.categoria);
    var url = AIPulse.urlNoticia(noticia.id);
    var clases = "tarjeta" + (opciones.variante ? " tarjeta--" + opciones.variante : "");

    var $tarjeta = $("<article>", { "class": clases, "data-id": noticia.id });

    // Imagen (no se usa en la variante compacta)
    if (opciones.variante !== "compacta") {
      $tarjeta.append(
        $("<a>", { "class": "tarjeta__enlace-imagen", href: url, tabindex: "-1", "aria-hidden": "true" })
          .append($("<img>", {
            "class": "tarjeta__imagen",
            src: noticia.imagen,
            alt: noticia.altImagen,
            loading: "lazy",
            width: 1200,
            height: 675
          }))
      );
    } else if (opciones.numero) {
      $tarjeta.append($("<span>", { "class": "tarjeta__numero", "aria-hidden": "true" }).text("0" + opciones.numero));
    }

    // Metadatos: categoría (con su color), tipo de fuente y "última hora"
    var $meta = $("<div>", { "class": "tarjeta__meta" })
      .append($("<span>", { "class": "etiqueta-cat" }).css("--cat", categoria.color).text(categoria.nombre))
      .append($("<span>", { "class": "tipo-fuente", "data-tipo": noticia.tipoFuente })
        .text(AIPulse.nombreTipoFuente(datosNoticias, noticia.tipoFuente)));
    if (noticia.ultimaHora) {
      $meta.append($("<span>", { "class": "etiqueta-urgente" }).text("Última hora"));
    }

    // Titular (con resaltado de la búsqueda si procede)
    var $enlaceTitular = $("<a>", { href: url });
    if (opciones.busqueda) {
      AIPulse.resaltar($enlaceTitular, noticia.titular, opciones.busqueda);
    } else {
      $enlaceTitular.text(noticia.titular);
    }

    var $cuerpo = $("<div>", { "class": "tarjeta__cuerpo" })
      .append($meta)
      .append($("<h3>", { "class": "tarjeta__titulo" }).append($enlaceTitular));

    if (opciones.resumen !== false) {
      $cuerpo.append($("<p>", { "class": "tarjeta__resumen" }).text(noticia.subtitulo));
    }

    // Pie: fuente, fecha y botón para guardar en "Mis noticias"
    $cuerpo.append(
      $("<div>", { "class": "tarjeta__pie" })
        .append($("<span>").text(noticia.fuente + " · " + AIPulse.formatearFecha(noticia.fechaPublicacion, "corta")))
        .append(
          $("<button>", {
            type: "button",
            "class": "boton-guardar",
            "data-id": noticia.id,
            "aria-pressed": "false",
            "aria-label": "Guardar en Mis noticias: " + noticia.titular
          }).append(AIPulse.icono("bookmark"))
        )
    );

    return $tarjeta.append($cuerpo);
  };

  /**
   * Devuelve una copia de las noticias ordenada de más reciente a más antigua.
   * @param {Object[]} lista Array de noticias.
   * @returns {Object[]}
   */
  function ordenarPorFecha(lista) {
    return lista.slice().sort(function (a, b) {
      return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
    });
  }


  /**
   * Rellena los indicadores de la cabecera HUD con datos REALES del JSON:
   * número de noticias, organizaciones de origen distintas (sin contar los
   * análisis propios) y la fecha de verificación más reciente.
   * @param {Object} datos Objeto completo de noticias.json.
   * @returns {void}
   */
  function pintarIndicadores(datos) {
    var organizaciones = [];
    var ultimaVerificacion = "";
    $.each(datos.noticias, function (indice, noticia) {
      if (noticia.tipoFuente !== "analisis" && organizaciones.indexOf(noticia.fuente) === -1) {
        organizaciones.push(noticia.fuente);
      }
      if (noticia.fechaVerificacion > ultimaVerificacion) {   // Las fechas ISO se comparan como texto
        ultimaVerificacion = noticia.fechaVerificacion;
      }
    });
    $("#ind-noticias").text(datos.noticias.length);
    $("#ind-fuentes").text(organizaciones.length);
    $("#ind-verificacion").text(AIPulse.formatearFecha(ultimaVerificacion, "corta"));
  }


  /* -------------------------------------------------------------------
     1. FRANJA DE ÚLTIMA HORA
     ------------------------------------------------------------------- */

  /**
   * Rellena el ticker con las noticias marcadas como "ultimaHora".
   * La lista se duplica para que la animación CSS sea continua.
   * @param {Object[]} noticias Noticias ordenadas por fecha.
   * @returns {void}
   */
  function pintarUltimaHora(noticias) {
    var $pista = $("#ticker-pista").empty();
    var urgentes = $.grep(noticias, function (n) {
      return n.ultimaHora;
    });

    // Dos vueltas: la segunda copia se oculta a los lectores de pantalla
    for (var vuelta = 0; vuelta < 2; vuelta++) {
      $.each(urgentes, function (indice, noticia) {
        var $enlace = $("<a>", { href: AIPulse.urlNoticia(noticia.id) })
          .append($("<span>", { "class": "ultima-hora__hora" }).text(AIPulse.formatearFecha(noticia.fechaPublicacion, "corta")))
          .append($("<span>").text(noticia.titular));
        var $item = $("<li>", { "class": "ultima-hora__item" }).append($enlace);
        if (vuelta === 1) {
          $item.attr("aria-hidden", "true");
          $enlace.attr("tabindex", "-1");
        }
        $pista.append($item);
      });
    }
  }


  /* -------------------------------------------------------------------
     2. PORTADA: PRINCIPAL, LATERALES Y DESTACADAS
     ------------------------------------------------------------------- */

  /**
   * Dibuja la noticia principal (la destacada más reciente), dos
   * noticias laterales y tres destacadas de distinto tamaño.
   * @param {Object[]} noticias Noticias ordenadas por fecha.
   * @returns {void}
   */
  function pintarPortada(noticias) {
    var destacadas = $.grep(noticias, function (n) {
      return n.destacada;
    });
    if (destacadas.length === 0) {
      destacadas = noticias;   // Si el JSON no marca ninguna, se usan las más recientes
    }

    var principal = destacadas[0];
    var categoria = AIPulse.obtenerCategoria(datosNoticias, principal.categoria);
    var url = AIPulse.urlNoticia(principal.id);

    var $principal = $("<article>", { "class": "principal", "data-id": principal.id })
      .append($("<img>", { "class": "principal__imagen", src: principal.imagen, alt: principal.altImagen, width: 1200, height: 675 }))
      // Código de registro: identificador y fecha de verificación reales de la noticia
      .append($("<span>", { "class": "principal__registro" })
        .text("ID " + principal.id.toUpperCase() + " // verificada " + AIPulse.formatearFecha(principal.fechaVerificacion, "corta")))
      .append(
        $("<div>", { "class": "principal__contenido" })
          .append(
            $("<div>", { "class": "principal__meta" })
              .append($("<span>", { "class": "etiqueta-urgente" }).text("Noticia principal"))
              .append($("<span>", { "class": "etiqueta-cat" }).css("--cat", categoria.color).text(categoria.nombre))
              .append($("<span>", { "class": "tipo-fuente", "data-tipo": principal.tipoFuente }).text(AIPulse.nombreTipoFuente(datosNoticias, principal.tipoFuente)))
          )
          .append($("<h2>", { "class": "principal__titulo" }).append($("<a>", { href: url }).text(principal.titular)))
          .append($("<p>", { "class": "principal__resumen" }).text(principal.subtitulo))
          .append(
            $("<div>", { "class": "principal__pie" })
              .append($("<span>").text(principal.fuente + " · " + AIPulse.formatearFecha(principal.fechaPublicacion) + " · " + AIPulse.tiempoLectura(principal) + " min de lectura"))
              .append(
                $("<button>", { type: "button", "class": "boton-guardar", "data-id": principal.id, "aria-pressed": "false", "aria-label": "Guardar en Mis noticias: " + principal.titular })
                  .append(AIPulse.icono("bookmark"))
              )
          )
      );
    $("#portada-principal").empty().append($principal);

    // Columna lateral: la primera con imagen panorámica y la segunda en
    // formato compacto numerado, para variar la composición
    var $lateral = $("#portada-lateral").empty();
    $.each(destacadas.slice(1, 3), function (indice, noticia) {
      if (indice === 0) {
        $lateral.append(AIPulse.crearTarjeta(noticia));
      } else {
        $lateral.append(AIPulse.crearTarjeta(noticia, { variante: "compacta", numero: 2 }));
      }
    });

    // Fila de destacadas: tres tarjetas con tamaños distintos (Grid 5/4/3)
    var $fila = $("#destacadas").empty();
    $.each(destacadas.slice(3, 6), function (indice, noticia) {
      if (indice === 0) {
        $fila.append(AIPulse.crearTarjeta(noticia, { variante: "grande" }));
      } else if (indice === 1) {
        $fila.append(AIPulse.crearTarjeta(noticia));
      } else {
        $fila.append(AIPulse.crearTarjeta(noticia, { variante: "compacta", numero: 3 }));
      }
    });

    // Microinteracción: al pasar el ratón por la principal se resalta su titular
    $principal.on("mouseenter", function () {
      $(this).find(".principal__titulo a").css("text-decoration", "underline");
    }).on("mouseleave", function () {
      $(this).find(".principal__titulo a").css("text-decoration", "");
    });
  }


  /* -------------------------------------------------------------------
     3. EXPLORADOR DE NOTICIAS
     ------------------------------------------------------------------- */

  /**
   * Crea los chips de filtro a partir de las categorías del JSON.
   * @returns {void}
   */
  function pintarChips() {
    var $chips = $("#chips-categorias").empty();
    var opciones = [{ id: "todas", nombre: "Todas", color: "#8B95A5" }, { id: "ultima", nombre: "Última hora", color: "#FF365E" }]
      .concat(datosNoticias.categorias);

    $.each(opciones, function (indice, opcion) {
      $chips.append(
        $("<button>", {
          type: "button",
          "class": "chip",
          "data-categoria": opcion.id,
          "aria-pressed": "false"
        }).css("--cat", opcion.color).text(opcion.nombre)
      );
    });
  }

  /**
   * Rellena el selector de tipo de fuente con los tipos del JSON.
   * @returns {void}
   */
  function pintarSelectorTipos() {
    var $selector = $("#filtro-tipo");
    $.each(datosNoticias.tiposFuente, function (indice, tipo) {
      $selector.append($("<option>", { value: tipo.id }).text(tipo.nombre));
    });
  }

  /**
   * Aplica los criterios actuales y vuelve a dibujar los resultados.
   * Es la función central del explorador: la llaman todos los eventos.
   * @returns {void}
   */
  function actualizarExplorador() {
    var resultados = AIPulse.filtrarNoticias(datosNoticias.noticias, estado, datosNoticias.categorias);
    var $rejilla = $("#resultados").empty();

    // Chips: se marca como activo el que coincide con el estado
    $("#chips-categorias .chip").each(function () {
      var activo = $(this).data("categoria") === estado.categoria;
      $(this).toggleClass("activo", activo).attr("aria-pressed", String(activo));
    });

    // Barra de categorías de la cabecera sincronizada con el filtro
    $(".nav-categorias__enlace").removeClass("activo");
    $(".nav-categorias__enlace[data-categoria='" + estado.categoria + "']").addClass("activo");

    // Botón para limpiar la búsqueda visible solo si hay texto
    $("#limpiar-busqueda").toggle(estado.texto.length > 0);

    // Contador de resultados (zona aria-live: se anuncia a lectores de pantalla)
    var $contador = $("#contador-resultados").empty();
    $contador.append($("<strong>").text(resultados.length))
      .append(document.createTextNode(resultados.length === 1 ? " noticia encontrada" : " noticias encontradas"));
    if (estado.texto) {
      $contador.append(document.createTextNode(" para «" + estado.texto + "»"));
    }

    // Sin resultados: estado vacío con sugerencia
    if (resultados.length === 0) {
      $rejilla.append(AIPulse.crearEstado("vacio", "No hay noticias que coincidan",
        "Prueba con otras palabras, elige «Todas» las categorías o cambia el tipo de fuente."));
      $("#mostrar-mas").hide();
      return;
    }

    // Se muestran solo las primeras "visibles" noticias
    var limite = Math.min(estado.visibles, resultados.length);
    for (var i = 0; i < limite; i++) {
      var $tarjeta = AIPulse.crearTarjeta(resultados[i], { busqueda: estado.texto });
      $tarjeta.hide();
      $rejilla.append($tarjeta);
      $tarjeta.fadeIn(250);   // Aparición suave de cada resultado
    }

    // Botón "Mostrar más" solo si quedan noticias por enseñar
    var restantes = resultados.length - limite;
    $("#mostrar-mas").toggle(restantes > 0)
      .find(".mostrar-mas__texto").text("Mostrar más (" + restantes + ")");

    AIPulse.sincronizarGuardadas();
  }

  /**
   * Cambia la categoría activa del explorador y lo desplaza a la vista.
   * @param {string} categoria Id de categoría, "todas" o "ultima".
   * @param {boolean} desplazar Si es true, la página se desplaza al explorador.
   * @returns {void}
   */
  function seleccionarCategoria(categoria, desplazar) {
    estado.categoria = categoria;
    estado.visibles = TAMANO_TANDA;
    actualizarExplorador();
    if (desplazar) {
      $("html, body").animate({ scrollTop: $("#explorador").offset().top - 90 }, 400);
    }
  }

  /**
   * Asocia todos los eventos del explorador. Cada acción del usuario
   * modifica el objeto "estado" y vuelve a llamar a actualizarExplorador().
   * @returns {void}
   */
  function activarEventosExplorador() {
    // Clic en un chip de categoría
    $("#chips-categorias").on("click", ".chip", function () {
      seleccionarCategoria($(this).data("categoria"), false);
    });

    // Escritura en el buscador: se filtra mientras se escribe
    $("#busqueda-explorador").on("input", function () {
      estado.texto = String($(this).val()).trim();
      estado.visibles = TAMANO_TANDA;
      actualizarExplorador();
    });

    // Botón para limpiar la búsqueda
    $("#limpiar-busqueda").on("click", function () {
      $("#busqueda-explorador").val("").trigger("input").trigger("focus");
    });

    // Cambio en los selectores de tipo de fuente y de orden
    $("#filtro-tipo").on("change", function () {
      estado.tipo = $(this).val();
      estado.visibles = TAMANO_TANDA;
      actualizarExplorador();
    });

    $("#orden").on("change", function () {
      estado.orden = $(this).val();
      actualizarExplorador();
    });

    // Conmutador de vista cuadrícula / lista (toggleClass sobre la rejilla)
    $(".conmutador-vista").on("click", "button", function () {
      var vista = $(this).data("vista");
      $(".conmutador-vista button").removeClass("activo").attr("aria-pressed", "false");
      $(this).addClass("activo").attr("aria-pressed", "true");
      $("#resultados").toggleClass("vista-lista", vista === "lista");
    });

    // "Mostrar más": añade otra tanda de noticias
    $("#mostrar-mas").on("click", function () {
      estado.visibles += TAMANO_TANDA;
      actualizarExplorador();
    });

    // Restablecer todos los filtros
    $("#restablecer-filtros").on("click", function () {
      estado = { categoria: "todas", texto: "", tipo: "todos", orden: "recientes", visibles: TAMANO_TANDA };
      $("#busqueda-explorador").val("");
      $("#filtro-tipo").val("todos");
      $("#orden").val("recientes");
      actualizarExplorador();
    });

    // Barra de categorías de la cabecera: en la portada filtra sin recargar
    $(".nav-categorias__enlace[data-categoria]").on("click", function (evento) {
      evento.preventDefault();
      seleccionarCategoria($(this).data("categoria"), true);
    });

    // Buscador de la cabecera: en la portada envía el texto al explorador
    $(".form-busqueda").on("submit", function (evento) {
      evento.preventDefault();
      var texto = String($(this).find("input[name='q']").val()).trim();
      $("#busqueda-explorador").val(texto).trigger("input");
      $("html, body").animate({ scrollTop: $("#explorador").offset().top - 90 }, 400);
    });
  }


  /* -------------------------------------------------------------------
     4. INVESTIGACIÓN DESTACADA
     ------------------------------------------------------------------- */

  /**
   * Dibuja la noticia de investigación principal y una lista numerada.
   * @param {Object[]} noticias Noticias ordenadas por fecha.
   * @returns {void}
   */
  function pintarInvestigacion(noticias) {
    var ciencia = $.grep(noticias, function (n) {
      return n.categoria === "investigacion";
    });
    if (ciencia.length === 0) {
      $("#investigacion").html(AIPulse.crearEstado("vacio", "Sin investigaciones en esta edición", "Vuelve pronto."));
      return;
    }

    // La principal es la primera destacada; si no hay, la más reciente
    var principal = $.grep(ciencia, function (n) { return n.destacada; })[0] || ciencia[0];
    $("#investigacion-principal").empty().append(AIPulse.crearTarjeta(principal, { variante: "grande" }));

    var $lista = $("#investigacion-lista").empty();
    $.each(ciencia, function (indice, noticia) {
      if (noticia.id === principal.id) {
        return;   // continue dentro de $.each
      }
      $lista.append(
        $("<li>", { "class": "investigacion__item" }).append(
          $("<div>")
            .append($("<span>", { "class": "tipo-fuente", "data-tipo": noticia.tipoFuente }).text(AIPulse.nombreTipoFuente(datosNoticias, noticia.tipoFuente)))
            .append($("<h3>").append($("<a>", { href: AIPulse.urlNoticia(noticia.id) }).text(noticia.titular)))
            .append($("<p>").text(noticia.fuente + " · " + AIPulse.formatearFecha(noticia.fechaPublicacion, "corta")))
        )
      );
    });
  }


  /* -------------------------------------------------------------------
     5-8. MODEL TRACKER, AI RADAR, CRONOLOGÍA Y FUENTES
     ------------------------------------------------------------------- */

  /**
   * Avance del Model Tracker: los cinco modelos más recientes en una tabla.
   * @param {Object} datos Objeto de modelos.json.
   * @returns {void}
   */
  function pintarTracker(datos) {
    var $cuerpo = $("#tracker-cuerpo").empty();
    var modelos = datos.modelos.slice().sort(function (a, b) {
      return b.fechaLanzamiento.localeCompare(a.fechaLanzamiento);
    }).slice(0, 5);

    $.each(modelos, function (indice, modelo) {
      var $nombre = $("<td>", { "data-etiqueta": "Modelo" })
        .append($("<span>", { "class": "modelo__nombre" }).text(modelo.nombre))
        .append($("<span>", { "class": "modelo__org" }).text(modelo.organizacion));
      $cuerpo.append(
        $("<tr>")
          .append($nombre)
          .append($("<td>", { "data-etiqueta": "Lanzamiento", "class": "modelo__fecha" }).text(AIPulse.formatearFecha(modelo.fechaLanzamiento, "corta")))
          .append($("<td>", { "data-etiqueta": "Tipo" }).append($("<span>", { "class": "tipo-modelo" }).text(AIPulse.nombreTipoModelo(modelo.tipo))))
          .append($("<td>", { "data-etiqueta": "Dato clave", "class": "modelo__dato" }).text(modelo.dato))
      );
    });
  }

  /**
   * Cifras de AI Radar: total de ubicaciones, empresas, centros y países.
   * @param {Object} datos Objeto de ubicaciones.json.
   * @returns {void}
   */
  function pintarCifrasRadar(datos) {
    var cuentas = { empresa: 0, investigacion: 0, institucion: 0, evento: 0 };
    var paises = [];
    $.each(datos.ubicaciones, function (indice, lugar) {
      cuentas[lugar.tipo] = (cuentas[lugar.tipo] || 0) + 1;
      // El país va entre paréntesis en "ciudad": "Londres (Reino Unido)"
      var coincidencia = /\(([^)]+)\)/.exec(lugar.ciudad);
      if (coincidencia && paises.indexOf(coincidencia[1]) === -1) {
        paises.push(coincidencia[1]);
      }
    });
    $("#cifra-ubicaciones").text(datos.ubicaciones.length);
    $("#cifra-paises").text(paises.length);
    $("#cifra-empresas").text(cuentas.empresa);
    $("#cifra-centros").text(cuentas.investigacion + cuentas.institucion);
  }

  /**
   * Cronología reciente: los seis últimos hitos ya ocurridos, en orden.
   * @param {Object} datos Objeto de timeline.json.
   * @returns {void}
   */
  function pintarCronologia(datos) {
    var $lista = $("#cronologia-mini").empty();
    var realizados = $.grep(datos.eventos, function (e) {
      return e.estado === "realizado";
    }).sort(function (a, b) {
      return a.fecha.localeCompare(b.fecha);
    });

    $.each(realizados.slice(-6), function (indice, evento) {
      var categoria = AIPulse.obtenerCategoria(datosNoticias, evento.categoria);
      var $titulo = evento.noticia ?
        $("<a>", { href: AIPulse.urlNoticia(evento.noticia) }).text(evento.titulo) :
        $("<span>").text(evento.titulo);
      $lista.append(
        $("<li>", { "class": "cronologia-mini__item" }).css("--cat", categoria.color)
          .append($("<span>", { "class": "cronologia-mini__fecha" }).text(AIPulse.formatearFecha(evento.fecha, "corta")))
          .append($("<h3>").append($titulo))
          .append($("<p>").text(evento.descripcion))
      );
    });
  }

  /**
   * Fuentes originales: agrupa las noticias por organización de origen
   * y enlaza a la web principal de cada una (sin repetir).
   * @param {Object[]} noticias Array de noticias.
   * @returns {void}
   */
  function pintarFuentes(noticias) {
    var fuentes = {};   // Objeto usado como diccionario: nombre → {total, url}
    $.each(noticias, function (indice, noticia) {
      if (noticia.tipoFuente === "analisis" || !AIPulse.esUrlSegura(noticia.urlFuente)) {
        return;
      }
      if (!fuentes[noticia.fuente]) {
        // new URL(...).origin obtiene "https://dominio" a partir de la URL completa
        fuentes[noticia.fuente] = { total: 0, url: new URL(noticia.urlFuente).origin };
      }
      fuentes[noticia.fuente].total++;
    });

    var $lista = $("#lista-fuentes").empty();
    for (var nombre in fuentes) {   // Bucle for-in para recorrer un objeto (03_IWI.pdf, p. 41)
      var fuente = fuentes[nombre];
      $lista.append(
        $("<li>", { "class": "fuente-item" }).append(
          $("<a>", { href: fuente.url, target: "_blank", rel: "noopener noreferrer" })
            .append($("<span>")
              .append($("<span>", { "class": "fuente-item__nombre" }).text(nombre))
              .append($("<br>"))
              .append($("<span>", { "class": "fuente-item__total" }).text(fuente.total + (fuente.total === 1 ? " noticia" : " noticias"))))
            .append(AIPulse.icono("arrow_outward"))
        )
      );
    }
  }

  /**
   * Muestra un error en todas las zonas que dependen de noticias.json.
   * @param {string} motivo Texto del error devuelto por AJAX.
   * @returns {void}
   */
  function mostrarErrorNoticias(motivo) {
    var $error = AIPulse.crearEstado("error", "No se pudieron cargar las noticias",
      "Comprueba tu conexión o abre la web desde un servidor (Live Server o GitHub Pages). Detalle técnico: " + motivo + ".");
    $("#portada-principal").empty().append($error);
    $("#portada-lateral, #destacadas, #investigacion-principal, #investigacion-lista").empty();
    $("#resultados").empty().append($error.clone());
    $("#ticker-pista").empty().append($("<li>", { "class": "ultima-hora__item" }).text("Noticias no disponibles en este momento."));
  }


  /* -------------------------------------------------------------------
     INICIO: solo se ejecuta en la portada
     ------------------------------------------------------------------- */
  $(function () {
    if ($("body").data("pagina") !== "inicio") {
      return;
    }

    // Parámetros iniciales de la URL: index.html?cat=modelos o ?q=texto
    var categoriaInicial = AIPulse.obtenerParametro("cat");
    var textoInicial = AIPulse.obtenerParametro("q");

    AIPulse.cargarJSON("noticias", function (datos) {
      datosNoticias = datos;
      var noticias = ordenarPorFecha(datos.noticias);

      if (noticias.length === 0) {
        mostrarErrorNoticias("el archivo no contiene noticias");
        return;
      }

      pintarIndicadores(datos);
      pintarUltimaHora(noticias);
      pintarPortada(noticias);
      pintarChips();
      pintarSelectorTipos();
      pintarInvestigacion(noticias);
      pintarFuentes(noticias);
      activarEventosExplorador();

      // Se aplica el estado inicial procedente de la URL, validándolo
      if (categoriaInicial && (categoriaInicial === "ultima" || AIPulse.buscarPorId(datos.categorias, categoriaInicial))) {
        estado.categoria = categoriaInicial;
      }
      if (textoInicial) {
        estado.texto = textoInicial.slice(0, 80);
        $("#busqueda-explorador").val(estado.texto);
      }
      actualizarExplorador();
      AIPulse.sincronizarGuardadas();

      if (categoriaInicial || textoInicial) {
        $("html, body").animate({ scrollTop: $("#explorador").offset().top - 90 }, 400);
      }

      // La cronología necesita los colores de las categorías: se carga después
      AIPulse.cargarJSON("timeline", pintarCronologia, function () {
        $("#cronologia-mini").html(AIPulse.crearEstado("error", "Cronología no disponible", "No se pudo cargar data/timeline.json."));
      });
    }, mostrarErrorNoticias);

    AIPulse.cargarJSON("modelos", pintarTracker, function () {
      $("#tracker-cuerpo").html($("<tr>").append($("<td>", { colspan: 4 }).text("No se pudo cargar data/modelos.json.")));
    });

    AIPulse.cargarJSON("ubicaciones", pintarCifrasRadar, function () {
      $(".radar-acceso__cifras").hide();
    });

    // Botón de pausa del ticker (accesibilidad: detener el movimiento)
    $("#pausar-ticker").on("click", function () {
      var $pista = $("#ticker-pista");
      $pista.toggleClass("pausada");
      var pausado = $pista.hasClass("pausada");
      $(this).attr("aria-pressed", String(pausado))
        .attr("aria-label", pausado ? "Reanudar titulares" : "Pausar titulares")
        .find(".icono").text(pausado ? "play_arrow" : "pause");
    });
  });

})(jQuery, window.AIPulse);
