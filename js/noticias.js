// Lógica de la portada: con los datos de los JSON construye con jQuery todo lo que se ve en index.html
// En el HTML no hay ninguna noticia escrita, si cambias data/noticias.json la portada cambia sola

// Modo estricto para detectar errores comunes
"use strict";

// Función que se ejecuta sola, recibe jQuery y el objeto AIPulse que creó main.js
(function ($, AIPulse) {

  // Cuántas tarjetas enseña el explorador cada vez que se pulsa Mostrar más
  var TAMANO_TANDA = 6;

  // Estado del explorador: guarda los filtros que el usuario tiene puestos en cada momento
  var estado = {
    categoria: "todas",
    texto: "",
    tipo: "todos",
    orden: "recientes",
    visibles: TAMANO_TANDA
  };

  // Aquí guardaremos el JSON de noticias completo cuando llegue
  var datosNoticias = null;

  // Componente reutilizable que crea la tarjeta de una noticia, se usa en la portada, el explorador y la investigación
  // Recibe la noticia y unas opciones: la variante de tamaño, si lleva resumen y el texto buscado para resaltarlo
  AIPulse.crearTarjeta = function (noticia, opciones) {
    // Si no nos pasan opciones usamos un objeto vacío
    opciones = opciones || {};
    var categoria = AIPulse.obtenerCategoria(datosNoticias, noticia.categoria);
    var url = AIPulse.urlNoticia(noticia.id);
    // La clase base es tarjeta y si hay variante se añade, por ejemplo la variante grande
    var clases = "tarjeta" + (opciones.variante ? " tarjeta--" + opciones.variante : "");

    // Creamos la etiqueta article que envuelve toda la tarjeta
    var $tarjeta = $("<article>", { "class": clases, "data-id": noticia.id });

    // La variante compacta no lleva imagen, las demás sí
    if (opciones.variante !== "compacta") {
      $tarjeta.append(
        // El enlace de la imagen se oculta al teclado y a lectores de pantalla porque el titular ya enlaza a lo mismo
        $("<a>", { "class": "tarjeta__enlace-imagen", href: url, tabindex: "-1", "aria-hidden": "true" })
          .append($("<img>", {
            "class": "tarjeta__imagen",
            src: noticia.imagen,
            alt: noticia.altImagen,
            // loading lazy hace que la imagen solo se descargue cuando se va a ver, el tamaño va con attr para que jQuery no lo convierta en estilo
            loading: "lazy" }).attr({ width: 1200, height: 675 }))
      );
    }

    // Línea de datos de la tarjeta: categoría y tipo de fuente
    var $meta = $("<div>", { "class": "tarjeta__meta" })
      // Todo el texto se mete con text y nunca con html, así un dato del JSON no puede inyectar código
      .append($("<span>", { "class": "etiqueta-cat" }).css("--cat", categoria.color).text(categoria.nombre))
      .append($("<span>", { "class": "tipo-fuente", "data-tipo": noticia.tipoFuente })
        .text(AIPulse.nombreTipoFuente(datosNoticias, noticia.tipoFuente)));
    // Si es de última hora añadimos su etiqueta en rojo
    if (noticia.ultimaHora) {
      $meta.append($("<span>", { "class": "etiqueta-urgente" }).text("Última hora"));
    }

    // El titular es un enlace a la página de detalle
    var $enlaceTitular = $("<a>", { href: url });
    // Si hay una búsqueda activa resaltamos las palabras encontradas en el titular
    if (opciones.busqueda) {
      AIPulse.resaltar($enlaceTitular, noticia.titular, opciones.busqueda);
    } else {
      $enlaceTitular.text(noticia.titular);
    }

    // Cuerpo de la tarjeta con los datos y el titular
    var $cuerpo = $("<div>", { "class": "tarjeta__cuerpo" })
      .append($meta)
      .append($("<h3>", { "class": "tarjeta__titulo" }).append($enlaceTitular));

    // El resumen se muestra salvo que nos pidan lo contrario
    if (opciones.resumen !== false) {
      $cuerpo.append($("<p>", { "class": "tarjeta__resumen" }).text(noticia.subtitulo));
    }

    // Pie de la tarjeta con la fuente, la fecha y el botón de guardar
    $cuerpo.append(
      $("<div>", { "class": "tarjeta__pie" })
        .append($("<span>").text(noticia.fuente + " · " + AIPulse.formatearFecha(noticia.fechaPublicacion, "corta")))
        .append(
          // El botón de guardar lleva el id de la noticia en data-id para saber cuál guardar al pulsarlo
          $("<button>", {
            type: "button",
            "class": "boton-guardar",
            "data-id": noticia.id,
            "aria-pressed": "false",
            "aria-label": "Guardar en Mis noticias: " + noticia.titular
          }).append(AIPulse.icono("bookmark"))
        )
    );

    // Devolvemos la tarjeta terminada para que quien la pidió la coloque donde quiera
    return $tarjeta.append($cuerpo);
  };

  // Devuelve una copia de la lista ordenada de la noticia más nueva a la más antigua
  function ordenarPorFecha(lista) {
    return lista.slice().sort(function (a, b) {
      return b.fechaPublicacion.localeCompare(a.fechaPublicacion);
    });
  }

  // Rellena la franja de última hora con los titulares marcados como ultimaHora
  function pintarUltimaHora(noticias) {
    // Vaciamos la lista antes de rellenarla
    var $pista = $("#ticker-pista").empty();
    $.each(noticias, function (indice, noticia) {
      // Las noticias que no son de última hora no entran en la franja
      if (!noticia.ultimaHora) {
        return;
      }
      // Cada titular es un elemento de lista con su fecha corta y un enlace a la noticia
      $pista.append(
        $("<li>", { "class": "ultima-hora__item" }).append(
          $("<a>", { href: AIPulse.urlNoticia(noticia.id) })
            .append($("<span>", { "class": "ultima-hora__hora" }).text(AIPulse.formatearFecha(noticia.fechaPublicacion, "corta")))
            .append($("<span>").text(noticia.titular))
        )
      );
    });
  }

  // Datos del carrusel de la portada: las noticias que muestra y cuál está activa
  var escaparate = { noticias: [], activa: 0 };

  // Dibuja la parte de arriba de la portada: el carrusel y la fila de destacadas
  function pintarPortada(noticias) {
    // $.grep filtra la lista y se queda solo con las noticias marcadas como destacadas
    var destacadas = $.grep(noticias, function (n) {
      return n.destacada;
    });
    // Si el JSON no marca ninguna usamos las más recientes para que la portada nunca quede vacía
    if (destacadas.length === 0) {
      destacadas = noticias;
    }

    // Las tres primeras destacadas van al carrusel
    escaparate.noticias = destacadas.slice(0, 3);
    var $pista = $("#escaparate-pista").empty();
    var $pasos = $("#escaparate-pasos").empty();
    // Por cada una creamos su diapositiva y su botón numerado
    $.each(escaparate.noticias, function (indice, noticia) {
      $pista.append(crearDiapositiva(noticia, indice));
      $pasos.append(
        $("<button>", {
          type: "button",
          "class": "escaparate__paso",
          "data-indice": indice,
          // El texto accesible del botón dice qué noticia es y cuántas hay
          "aria-label": "Noticia " + (indice + 1) + " de " + escaparate.noticias.length + ": " + noticia.titular
        }).text(indice + 1)
      );
    });
    // Empezamos en la primera noticia y activamos los controles del carrusel
    irADiapositiva(0);
    activarEscaparate();

    // Fila de destacadas debajo del carrusel con las tres siguientes, cada una con un tamaño distinto
    var $fila = $("#destacadas").empty();
    $.each(destacadas.slice(3, 6), function (indice, noticia) {
      // La primera es grande, la segunda normal y la tercera compacta sin imagen
      if (indice === 0) {
        $fila.append(AIPulse.crearTarjeta(noticia, { variante: "grande" }));
      } else if (indice === 1) {
        $fila.append(AIPulse.crearTarjeta(noticia));
      } else {
        $fila.append(AIPulse.crearTarjeta(noticia, { variante: "compacta" }));
      }
    });
  }

  // Crea una diapositiva del carrusel: la ilustración como fondo tenue y encima una ficha grande con la noticia
  function crearDiapositiva(noticia, indice) {
    var categoria = AIPulse.obtenerCategoria(datosNoticias, noticia.categoria);
    var url = AIPulse.urlNoticia(noticia.id);
    // aria-roledescription y aria-label ayudan a los lectores de pantalla a entender que es un carrusel
    return $("<article>", {
      "class": "escaparate__diapositiva",
      "aria-roledescription": "diapositiva",
      "aria-label": (indice + 1) + " de " + escaparate.noticias.length
    })
      // Imagen de fondo decorativa, sin texto alternativo y sin que se pueda arrastrar con el ratón
      .append(
        $("<img>", { "class": "escaparate__fondo", src: noticia.imagen, alt: "", draggable: "false" })
          .attr({ width: 1200, height: 675 })
      )
      // La ficha con categoría, fecha, titular, subtítulo, fuente y enlace para leerla
      .append(
        $("<div>", { "class": "escaparate__ficha" })
          .append(
            $("<p>", { "class": "escaparate__meta" })
              .append($("<span>", { "class": "etiqueta-cat" }).text(categoria.nombre))
              .append($("<span>").text(AIPulse.formatearFecha(noticia.fechaPublicacion)))
          )
          .append($("<h2>", { "class": "escaparate__titular" }).append($("<a>", { href: url }).text(noticia.titular)))
          .append($("<p>", { "class": "escaparate__resumen" }).text(noticia.subtitulo))
          .append(
            $("<p>", { "class": "escaparate__fuente" })
              .append($("<span>").text(noticia.fuente + " · " + AIPulse.tiempoLectura(noticia) + " min de lectura"))
              .append($("<a>", { "class": "escaparate__leer", href: url }).text("Leer la noticia"))
          )
      );
  }

  // Mueve el carrusel a la diapositiva indicada
  function irADiapositiva(indice) {
    var total = escaparate.noticias.length;
    // Con el resto de la división, si pasamos de la última volvemos a la primera y al revés
    indice = (indice + total) % total;
    escaparate.activa = indice;

    // Desplazamos la pista entera hacia la izquierda, el movimiento suave lo pone la transición del CSS
    $("#escaparate-pista").css("transform", "translateX(" + (-100 * indice) + "%)");
    // Solo la diapositiva activa es visible para los lectores de pantalla
    $("#escaparate-pista .escaparate__diapositiva").each(function (i) {
      var activa = i === indice;
      $(this).toggleClass("activa", activa).attr("aria-hidden", activa ? "false" : "true");
      // Los enlaces de las diapositivas ocultas salen del recorrido del tabulador
      $(this).find("a").attr("tabindex", activa ? null : "-1");
    });
    // Marcamos el botón numerado de la noticia activa
    $("#escaparate-pasos .escaparate__paso").each(function (i) {
      $(this).toggleClass("activo", i === indice).attr("aria-current", i === indice ? "true" : "false");
    });
  }

  // Efecto de apertura: al bajar, el marco del carrusel se va ensanchando hasta ocupar toda la ventana
  function abrirMarco() {
    var $marco = $("#escaparate-marco");
    // Si el marco no está en la página no hacemos nada
    if ($marco.length === 0) {
      return;
    }
    var $ventana = $(window);
    // Margen que hay a cada lado entre el borde de la ventana y la columna de texto
    var margen = ($ventana.width() - $(".portada .contenedor").first().width()) / 2;
    // Distancia que le queda al marco para llegar justo debajo de la cabecera
    var distancia = $marco.offset().top - $(".cabecera").outerHeight() - $ventana.scrollTop();
    // Convertimos esa distancia en un valor entre cero y uno, uno significa que ya ha llegado arriba
    var entrada = 1 - Math.min(Math.max(distancia / ($ventana.height() * 0.5), 0), 1);
    // clip-path recorta los lados del marco, cuanto más cerca está de arriba menos recorta
    $marco.css("clip-path", "inset(0 " + Math.round(margen * (1 - entrada)) + "px)");
  }

  // Enlaza todos los controles del carrusel
  function activarEscaparate() {
    var $escaparate = $("#escaparate");
    // Variables para el gesto de deslizar: dónde empezó el dedo o el ratón y si hubo arrastre
    var inicioX = null;
    var inicioY = 0;
    var arrastrado = false;

    // Flechas de anterior y siguiente
    $("#escaparate-anterior").on("click", function () {
      irADiapositiva(escaparate.activa - 1);
    });
    $("#escaparate-siguiente").on("click", function () {
      irADiapositiva(escaparate.activa + 1);
    });
    // Botones numerados para ir directamente a una noticia
    $("#escaparate-pasos").on("click", ".escaparate__paso", function () {
      irADiapositiva(Number($(this).attr("data-indice")));
    });

    // Con el foco dentro del carrusel, las flechas del teclado también cambian de noticia
    $escaparate.on("keydown", function (evento) {
      if (evento.key === "ArrowLeft") {
        irADiapositiva(escaparate.activa - 1);
      } else if (evento.key === "ArrowRight") {
        irADiapositiva(escaparate.activa + 1);
      }
    });

    // Gesto de deslizar con el dedo o arrastrar con el ratón usando los eventos pointer
    $("#escaparate-pista")
      // Al apoyar el dedo o pulsar el ratón guardamos la posición inicial
      .on("pointerdown", function (evento) {
        inicioX = evento.clientX;
        inicioY = evento.clientY;
        arrastrado = false;
      })
      // Al soltar calculamos cuánto se ha movido en horizontal y en vertical
      .on("pointerup pointercancel", function (evento) {
        if (inicioX === null) {
          return;
        }
        var dx = evento.clientX - inicioX;
        var dy = evento.clientY - inicioY;
        inicioX = null;

        // Solo cambiamos de noticia si el gesto es claramente horizontal y de más de 50 píxeles
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
          arrastrado = true;
          // Arrastrar hacia la izquierda pasa a la siguiente y hacia la derecha a la anterior
          irADiapositiva(escaparate.activa + (dx < 0 ? 1 : -1));
        }
      })
      // Si se ha arrastrado, cancelamos el clic para que no se abra el enlace sin querer
      .on("click", "a", function (evento) {
        if (arrastrado) {
          evento.preventDefault();
          arrastrado = false;
        }
      });

    // Al hacer scroll o cambiar el tamaño de la ventana recalculamos la apertura del marco
    var pendiente = false;
    $(window).on("scroll resize", function () {
      // requestAnimationFrame agrupa los eventos para hacer como mucho un cálculo por fotograma y que vaya fluido
      if (!pendiente) {
        pendiente = true;
        window.requestAnimationFrame(function () {
          abrirMarco();
          pendiente = false;
        });
      }
    });
    // Calculamos la apertura una vez al empezar
    abrirMarco();
  }

  // Crea los botones de categoría del explorador a partir de las categorías del JSON
  function pintarChips() {
    var $chips = $("#chips-categorias").empty();
    // Añadimos al principio las opciones Todas y Última hora
    var opciones = [{ id: "todas", nombre: "Todas", color: "#545454" }, { id: "ultima", nombre: "Última hora", color: "#C8102E" }]
      .concat(datosNoticias.categorias);

    $.each(opciones, function (indice, opcion) {
      $chips.append(
        $("<button>", {
          type: "button",
          "class": "chip",
          "data-categoria": opcion.id,
          "aria-pressed": "false"
        // Cada botón guarda su color en una variable de CSS
        }).css("--cat", opcion.color).text(opcion.nombre)
      );
    });
  }

  // Añade al desplegable de tipo de fuente las opciones que vienen en el JSON
  function pintarSelectorTipos() {
    var $selector = $("#filtro-tipo");
    $.each(datosNoticias.tiposFuente, function (indice, tipo) {
      $selector.append($("<option>", { value: tipo.id }).text(tipo.nombre));
    });
  }

  // Vuelve a dibujar los resultados del explorador según el estado actual de los filtros
  function actualizarExplorador() {
    // filtrarNoticias está en filtros.js y nos devuelve la lista ya filtrada y ordenada
    var resultados = AIPulse.filtrarNoticias(datosNoticias.noticias, estado, datosNoticias.categorias);
    var $rejilla = $("#resultados").empty();

    // Marcamos como activo el botón de la categoría elegida
    $("#chips-categorias .chip").each(function () {
      var activo = $(this).data("categoria") === estado.categoria;
      $(this).toggleClass("activo", activo).attr("aria-pressed", String(activo));
    });

    // También marcamos la categoría en la barra de categorías de la cabecera
    $(".nav-categorias__enlace").removeClass("activo");
    $(".nav-categorias__enlace[data-categoria='" + estado.categoria + "']").addClass("activo");

    // El botón de borrar la búsqueda solo aparece cuando hay texto escrito
    $("#limpiar-busqueda").toggle(estado.texto.length > 0);

    // Contador de resultados, el párrafo tiene aria-live para que los lectores de pantalla lo anuncien
    var $contador = $("#contador-resultados").empty();
    $contador.append($("<strong>").text(resultados.length))
      .append(document.createTextNode(resultados.length === 1 ? " noticia encontrada" : " noticias encontradas"));
    if (estado.texto) {
      $contador.append(document.createTextNode(" para «" + estado.texto + "»"));
    }

    // Si no hay resultados mostramos un mensaje con sugerencias y ocultamos Mostrar más
    if (resultados.length === 0) {
      $rejilla.append(AIPulse.crearEstado("vacio", "No hay noticias que coincidan",
        "Prueba con otras palabras, elige «Todas» las categorías o cambia el tipo de fuente."));
      $("#mostrar-mas").hide();
      return;
    }

    // Solo pintamos las tarjetas visibles en esta tanda
    var limite = Math.min(estado.visibles, resultados.length);
    for (var i = 0; i < limite; i++) {
      var $tarjeta = AIPulse.crearTarjeta(resultados[i], { busqueda: estado.texto });
      // Cada tarjeta entra oculta y aparece con un fundido suave
      $tarjeta.hide();
      $rejilla.append($tarjeta);
      $tarjeta.fadeIn(250);
    }

    // El botón Mostrar más indica cuántas noticias quedan por ver
    var restantes = resultados.length - limite;
    $("#mostrar-mas").toggle(restantes > 0)
      .find(".mostrar-mas__texto").text("Mostrar más (" + restantes + ")");

    // Los botones de guardar de las tarjetas nuevas se ponen en su estado correcto
    AIPulse.sincronizarGuardadas();
  }

  // Cambia la categoría del explorador y si se pide baja hasta él con una animación
  function seleccionarCategoria(categoria, desplazar) {
    estado.categoria = categoria;
    estado.visibles = TAMANO_TANDA;
    actualizarExplorador();
    if (desplazar) {
      $("html, body").animate({ scrollTop: $("#explorador").offset().top - 90 }, 400);
    }
  }

  // Enlaza todos los controles del explorador
  function activarEventosExplorador() {

    // Clic en un botón de categoría, usamos delegación porque los botones se crearon con JavaScript
    $("#chips-categorias").on("click", ".chip", function () {
      seleccionarCategoria($(this).data("categoria"), false);
    });

    // El evento input se dispara con cada letra, así los resultados cambian mientras escribes
    $("#busqueda-explorador").on("input", function () {
      estado.texto = String($(this).val()).trim();
      estado.visibles = TAMANO_TANDA;
      actualizarExplorador();
    });

    // Botón para borrar la búsqueda y volver a poner el foco en el buscador
    $("#limpiar-busqueda").on("click", function () {
      $("#busqueda-explorador").val("").trigger("input").trigger("focus");
    });

    // Cambio en el desplegable de tipo de fuente
    $("#filtro-tipo").on("change", function () {
      estado.tipo = $(this).val();
      estado.visibles = TAMANO_TANDA;
      actualizarExplorador();
    });

    // Cambio en el desplegable de orden
    $("#orden").on("change", function () {
      estado.orden = $(this).val();
      actualizarExplorador();
    });

    // Conmutador entre vista en cuadrícula y vista en lista, solo cambia una clase y el CSS hace el resto
    $(".conmutador-vista").on("click", "button", function () {
      var vista = $(this).data("vista");
      $(".conmutador-vista button").removeClass("activo").attr("aria-pressed", "false");
      $(this).addClass("activo").attr("aria-pressed", "true");
      $("#resultados").toggleClass("vista-lista", vista === "lista");
    });

    // Mostrar más suma otra tanda de tarjetas
    $("#mostrar-mas").on("click", function () {
      estado.visibles += TAMANO_TANDA;
      actualizarExplorador();
    });

    // Restablecer deja todos los filtros como al principio
    $("#restablecer-filtros").on("click", function () {
      estado = { categoria: "todas", texto: "", tipo: "todos", orden: "recientes", visibles: TAMANO_TANDA };
      $("#busqueda-explorador").val("");
      $("#filtro-tipo").val("todos");
      $("#orden").val("recientes");
      actualizarExplorador();
    });

    // En la portada los enlaces de la barra de categorías filtran sin recargar la página
    $(".nav-categorias__enlace[data-categoria]").on("click", function (evento) {
      evento.preventDefault();
      seleccionarCategoria($(this).data("categoria"), true);
    });

    // Los buscadores de la cabecera también buscan aquí sin recargar y bajan hasta el explorador
    $(".form-busqueda").on("submit", function (evento) {
      evento.preventDefault();
      var texto = String($(this).find("input[name='q']").val()).trim();
      $("#busqueda-explorador").val(texto).trigger("input");
      $("html, body").animate({ scrollTop: $("#explorador").offset().top - 90 }, 400);
    });
  }

  // Dibuja la sección de investigación destacada
  function pintarInvestigacion(noticias) {
    // Nos quedamos solo con las noticias de la categoría investigación
    var ciencia = $.grep(noticias, function (n) {
      return n.categoria === "investigacion";
    });
    // Si no hay ninguna lo decimos con un mensaje
    if (ciencia.length === 0) {
      $("#investigacion").html(AIPulse.crearEstado("vacio", "Sin investigaciones en esta edición", "Vuelve pronto."));
      return;
    }

    // La principal es la destacada de investigación y si no hay ninguna la primera de la lista
    var principal = $.grep(ciencia, function (n) { return n.destacada; })[0] || ciencia[0];
    $("#investigacion-principal").empty().append(AIPulse.crearTarjeta(principal, { variante: "grande" }));

    // El resto aparece como lista con su tipo de fuente, titular, fuente y fecha
    var $lista = $("#investigacion-lista").empty();
    $.each(ciencia, function (indice, noticia) {
      if (noticia.id === principal.id) {
        return;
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

  // Rellena la tabla de los últimos modelos con los cinco lanzamientos más recientes
  function pintarTracker(datos) {
    var $cuerpo = $("#tracker-cuerpo").empty();
    var modelos = datos.modelos.slice().sort(function (a, b) {
      return b.fechaLanzamiento.localeCompare(a.fechaLanzamiento);
    }).slice(0, 5);

    $.each(modelos, function (indice, modelo) {
      // Cada celda lleva data-etiqueta para que en móvil la tabla se pueda leer como tarjetas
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

  // Calcula las cifras del resumen de AI Radar a partir de data/ubicaciones.json
  function pintarCifrasRadar(datos) {
    // Contador por cada tipo de ubicación y lista de países sin repetir
    var cuentas = { empresa: 0, investigacion: 0, institucion: 0, evento: 0 };
    var paises = [];
    $.each(datos.ubicaciones, function (indice, lugar) {
      // Sumamos uno al tipo de esta ubicación
      cuentas[lugar.tipo] = (cuentas[lugar.tipo] || 0) + 1;

      // El país está escrito al final de la ciudad, entre signos de paréntesis, y esta expresión regular lo extrae
      var coincidencia = /\(([^)]+)\)/.exec(lugar.ciudad);
      // Si ese país todavía no estaba en la lista lo añadimos
      if (coincidencia && paises.indexOf(coincidencia[1]) === -1) {
        paises.push(coincidencia[1]);
      }
    });
    // Escribimos las cifras en la frase de la portada
    $("#cifra-ubicaciones").text(datos.ubicaciones.length);
    $("#cifra-paises").text(paises.length);
    $("#cifra-empresas").text(cuentas.empresa);
    $("#cifra-centros").text(cuentas.investigacion + cuentas.institucion);
  }

  // Rellena la cronología de la semana con los últimos hitos ya ocurridos
  function pintarCronologia(datos) {
    var $lista = $("#cronologia-mini").empty();
    // Filtramos los eventos realizados y los ordenamos por fecha
    var realizados = $.grep(datos.eventos, function (e) {
      return e.estado === "realizado";
    }).sort(function (a, b) {
      return a.fecha.localeCompare(b.fecha);
    });

    // slice con menos seis se queda con los seis últimos
    $.each(realizados.slice(-6), function (indice, evento) {
      var categoria = AIPulse.obtenerCategoria(datosNoticias, evento.categoria);
      // Si el hito tiene una noticia relacionada su título es un enlace y si no es texto normal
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

  // Construye la lista de fuentes originales contando cuántas noticias aporta cada una
  function pintarFuentes(noticias) {
    var fuentes = {};
    $.each(noticias, function (indice, noticia) {
      // Los análisis propios y los enlaces que no sean seguros no cuentan como fuente
      if (noticia.tipoFuente === "analisis" || !AIPulse.esUrlSegura(noticia.urlFuente)) {
        return;
      }
      // La primera vez que aparece una fuente guardamos la dirección de su web principal
      if (!fuentes[noticia.fuente]) {

        fuentes[noticia.fuente] = { total: 0, url: new URL(noticia.urlFuente).origin };
      }
      fuentes[noticia.fuente].total++;
    });

    var $lista = $("#lista-fuentes").empty();
    // Recorremos el objeto de fuentes y creamos un enlace por cada una que se abre en otra pestaña
    for (var nombre in fuentes) {
      var fuente = fuentes[nombre];
      $lista.append(
        $("<li>", { "class": "fuente-item" }).append(
          // rel noopener noreferrer es una medida de seguridad para los enlaces que abren otra pestaña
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

  // Mensaje de error si no se puede cargar el JSON de noticias, se pone en cada zona donde irían noticias
  function mostrarErrorNoticias(motivo) {
    var $error = AIPulse.crearEstado("error", "No se pudieron cargar las noticias",
      "Comprueba tu conexión o abre la web desde un servidor (Live Server o GitHub Pages). Detalle técnico: " + motivo + ".");
    $("#escaparate").empty().append($("<div>", { "class": "contenedor" }).append($error));
    $("#destacadas, #investigacion-principal, #investigacion-lista").empty();
    $("#resultados").empty().append($error.clone());
    $("#ticker-pista").empty().append($("<li>", { "class": "ultima-hora__item" }).text("Noticias no disponibles en este momento."));
    // La cronología solo se pide si llegan las noticias, así que aquí se quita su esqueleto de carga
    $("#cronologia-mini").empty();
    // El contador deja de decir Cargando noticias porque ya no va a llegar ninguna
    $("#contador-resultados").text("");
  }

  // Punto de entrada: cuando el HTML está listo arranca todo lo de la portada
  $(function () {
    // Este archivo solo trabaja en la portada, en el resto de páginas se sale sin hacer nada
    if ($("body").data("pagina") !== "inicio") {
      return;
    }

    // Leemos de la dirección si viene una categoría o una búsqueda, por ejemplo index.html?cat=modelos
    var categoriaInicial = AIPulse.obtenerParametro("cat");
    var textoInicial = AIPulse.obtenerParametro("q");

    // Pedimos las noticias por AJAX y cuando llegan pintamos cada sección
    AIPulse.cargarJSON("noticias", function (datos) {
      datosNoticias = datos;
      var noticias = ordenarPorFecha(datos.noticias);

      // Si el JSON llega vacío lo tratamos como un error
      if (noticias.length === 0) {
        mostrarErrorNoticias("el archivo no contiene noticias");
        return;
      }

      // Pintamos todas las secciones que dependen de las noticias
      pintarUltimaHora(noticias);
      pintarPortada(noticias);
      pintarChips();
      pintarSelectorTipos();
      pintarInvestigacion(noticias);
      pintarFuentes(noticias);
      activarEventosExplorador();

      // Si la dirección trae una categoría válida la aplicamos al explorador
      if (categoriaInicial && (categoriaInicial === "ultima" || AIPulse.buscarPorId(datos.categorias, categoriaInicial))) {
        estado.categoria = categoriaInicial;
      }
      // Si trae una búsqueda la escribimos en el buscador, como mucho 80 caracteres
      if (textoInicial) {
        estado.texto = textoInicial.slice(0, 80);
        $("#busqueda-explorador").val(estado.texto);
      }
      actualizarExplorador();
      AIPulse.sincronizarGuardadas();

      // Si se llegó con filtros en la dirección bajamos directamente al explorador
      if (categoriaInicial || textoInicial) {
        $("html, body").animate({ scrollTop: $("#explorador").offset().top - 90 }, 400);
      }

      // La cronología necesita las categorías de las noticias, por eso se pide cuando ya han llegado
      AIPulse.cargarJSON("timeline", pintarCronologia, function () {
        $("#cronologia-mini").html(AIPulse.crearEstado("error", "Cronología no disponible", "No se pudo cargar data/timeline.json."));
      });
    }, mostrarErrorNoticias);

    // Los modelos y las ubicaciones se piden aparte, cada uno con su propio mensaje si falla
    AIPulse.cargarJSON("modelos", pintarTracker, function () {
      $("#tracker-cuerpo").html($("<tr>").append($("<td>", { colspan: 4 }).text("No se pudo cargar data/modelos.json.")));
    });

    AIPulse.cargarJSON("ubicaciones", pintarCifrasRadar, function () {
      $("#radar-resumen").hide();
    });

  });

// Fin de la función, le pasamos jQuery y el objeto AIPulse
})(jQuery, window.AIPulse);
