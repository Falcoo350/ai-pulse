/* =====================================================================
   AI PULSE · main.js
   ---------------------------------------------------------------------
   Núcleo común a TODAS las páginas. Se carga después de jQuery
   (libs/jquery/jquery-4.0.0.min.js), de js/preferencias.js y del
   respaldo de datos (data/respaldo.js).

   Responsabilidades:
     1. Definir el espacio de nombres AIPulse, que agrupa las funciones
        compartidas para no crear decenas de variables globales.
     2. Cargar los archivos JSON mediante AJAX con $.ajax() siguiendo la
        estructura vista en clase (04_IWI.pdf, p. 12): url, type,
        dataType, beforeSend, success, error y complete.
     3. Ofrecer utilidades: formato de fechas, lectura de parámetros de
        la URL, tiempo de lectura, avisos flotantes y validación de URL.
     4. Gestionar el comportamiento común de la interfaz con jQuery:
        menú móvil, cabecera al desplazarse, botón de volver arriba,
        enlace activo del menú y fecha de la edición.

   Relación con otros archivos:
     · js/preferencias.js  → tema claro/oscuro y "Mis noticias".
     · js/filtros.js       → búsqueda y filtrado (usa AIPulse.normalizar).
     · js/noticias.js, js/detalle.js, js/modelos.js, js/mapa.js,
       js/actualidad.js, js/contacto.js → lógica de cada página; todos
       usan AIPulse.cargarJSON() para obtener sus datos.
   ===================================================================== */

"use strict";

/* Espacio de nombres compartido. Si preferencias.js ya lo creó, se
   reutiliza (operador ||); si no, se crea un objeto vacío. */
window.AIPulse = window.AIPulse || {};

(function ($, AIPulse) {

  /* -------------------------------------------------------------------
     1. DATOS Y CONFIGURACIÓN
     ------------------------------------------------------------------- */

  /* Objeto con las rutas RELATIVAS de los archivos de datos. Al ser
     relativas, funcionan igual en Live Server y en GitHub Pages aunque
     la web se publique dentro de /nombre-del-repositorio/. */
  AIPulse.rutas = {
    noticias: "data/noticias.json",
    modelos: "data/modelos.json",
    timeline: "data/timeline.json",
    ubicaciones: "data/ubicaciones.json"
  };

  /* Caché en memoria: guarda cada JSON ya descargado para no repetir la
     petición si dos componentes de la misma página lo necesitan. */
  AIPulse.datos = {};

  /* Cola de funciones que esperan un JSON cuya petición está en curso. */
  var esperando = {};

  /* Nombres de los meses para formatear fechas en español sin depender
     de la configuración regional del navegador. */
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
    "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  var MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun", "jul",
    "ago", "sept", "oct", "nov", "dic"];


  /* -------------------------------------------------------------------
     2. CARGA DE DATOS CON AJAX
     ------------------------------------------------------------------- */

  /**
   * Carga un archivo JSON del proyecto con $.ajax().
   * @param {string} clave     Nombre del conjunto de datos: "noticias",
   *                           "modelos", "timeline" o "ubicaciones".
   * @param {Function} exito   Función que recibe el objeto JSON ya
   *                           convertido por jQuery (dataType: "json").
   * @param {Function} [fallo] Función opcional que recibe el texto del
   *                           error si no se pueden obtener los datos.
   * @returns {void} El resultado se entrega de forma asíncrona.
   */
  AIPulse.cargarJSON = function (clave, exito, fallo) {
    // a) Si ya está en caché, se entrega inmediatamente.
    if (AIPulse.datos[clave]) {
      exito(AIPulse.datos[clave]);
      return;
    }

    // b) Si ya hay una petición en curso para ese archivo, la función se
    //    añade a la cola y se ejecutará cuando llegue la respuesta.
    if (esperando[clave]) {
      esperando[clave].push({ exito: exito, fallo: fallo });
      return;
    }

    // c) Primera petición: se crea la cola y se lanza AJAX.
    esperando[clave] = [{ exito: exito, fallo: fallo }];

    /* Reparte el resultado a todas las funciones de la cola. */
    function resolver(correcto, resultado) {
      var cola = esperando[clave];
      delete esperando[clave];
      for (var i = 0; i < cola.length; i++) {
        if (correcto) {
          cola[i].exito(resultado);
        } else if (typeof cola[i].fallo === "function") {
          cola[i].fallo(resultado);
        }
      }
    }

    $.ajax({
      url: AIPulse.rutas[clave],
      type: "GET",
      dataType: "json",            // jQuery convierte el texto JSON en objetos de JavaScript
      // beforeSend: se ejecuta justo antes de enviar la petición
      beforeSend: function () {
        console.log("[AI PULSE] Solicitando " + AIPulse.rutas[clave]);
      },
      // success: el JSON ya llega convertido en objeto; se guarda en caché
      success: function (datos) {
        AIPulse.datos[clave] = datos;
        resolver(true, datos);
      },
      // error: fallo de red, archivo inexistente, JSON mal formado o bloqueo file://
      error: function (xhr, estado) {
        /* Respaldo local: al abrir index.html con doble clic (protocolo
           file://) los navegadores bloquean AJAX por seguridad. En ese
           caso concreto se usan los mismos datos incluidos en
           data/respaldo.js y se avisa al usuario. En un servidor (Live
           Server o GitHub Pages) el respaldo NO se usa: si el JSON
           falla, se muestra el error real. */
        var respaldo = window.AIPULSE_RESPALDO && window.AIPULSE_RESPALDO[clave];
        if (window.location.protocol === "file:" && respaldo) {
          console.warn("[AI PULSE] AJAX bloqueado en file://. Se usa data/respaldo.js para " + clave);
          AIPulse.mostrarAvisoRespaldo();
          AIPulse.datos[clave] = respaldo;
          resolver(true, respaldo);
        } else {
          console.error("[AI PULSE] Error al cargar " + clave + ": " + estado + " (" + xhr.status + ")");
          resolver(false, estado);
        }
      },
      // complete: se ejecuta siempre al terminar, con éxito o con error
      complete: function () {
        console.log("[AI PULSE] Petición de " + clave + " finalizada");
      }
    });
  };

  /**
   * Muestra (una sola vez) la franja que informa del uso del respaldo.
   * @returns {void}
   */
  AIPulse.mostrarAvisoRespaldo = function () {
    $("#aviso-respaldo").slideDown(250);
  };


  /* -------------------------------------------------------------------
     3. UTILIDADES
     ------------------------------------------------------------------- */

  /**
   * Convierte una fecha "AAAA-MM-DD" en texto legible en español.
   * Se separan los números con split() en lugar de usar new Date()
   * para evitar que la zona horaria cambie el día mostrado.
   * @param {string} iso      Fecha en formato ISO (por ejemplo "2026-12-11").
   * @param {string} [estilo] "larga" (11 de diciembre de 2026, por defecto)
   *                          o "corta" (11 dic 2026).
   * @returns {string} Fecha formateada o cadena vacía si no es válida.
   */
  AIPulse.formatearFecha = function (iso, estilo) {
    if (typeof iso !== "string") {
      return "";
    }
    var partes = iso.split("-");
    var anio = partes[0];
    var mes = parseInt(partes[1], 10) - 1;
    var dia = parseInt(partes[2], 10);
    if (isNaN(mes) || mes < 0 || mes > 11) {
      return iso;
    }
    // Fechas solo con año y mes ("2026-11")
    if (isNaN(dia)) {
      return MESES[mes] + " de " + anio;
    }
    if (estilo === "corta") {
      return dia + " " + MESES_CORTOS[mes] + " " + anio;
    }
    return dia + " de " + MESES[mes] + " de " + anio;
  };

  /**
   * Devuelve el nombre del mes y el año de una fecha ISO ("diciembre de 2026").
   * @param {string} iso Fecha en formato AAAA-MM-DD.
   * @returns {string}
   */
  AIPulse.mesAnio = function (iso) {
    var partes = iso.split("-");
    return MESES[parseInt(partes[1], 10) - 1] + " de " + partes[0];
  };

  /**
   * Lee un parámetro de la dirección actual. Por ejemplo, en
   * noticia.html?id=n001 → AIPulse.obtenerParametro("id") devuelve "n001".
   * Los parámetros llegan en la URL igual que los datos de un formulario
   * enviado con method="GET" (05_IWI.pdf, p. 5).
   * @param {string} nombre Nombre del parámetro.
   * @returns {string|null} Valor del parámetro o null si no existe.
   */
  AIPulse.obtenerParametro = function (nombre) {
    var parametros = new URLSearchParams(window.location.search);
    return parametros.get(nombre);
  };

  /**
   * Construye la URL relativa de la página de detalle de una noticia.
   * @param {string} id Identificador de la noticia (n001, n002...).
   * @returns {string} Por ejemplo "noticia.html?id=n001".
   */
  AIPulse.urlNoticia = function (id) {
    return "noticia.html?id=" + encodeURIComponent(id);
  };

  /**
   * Busca un objeto en un array por su propiedad "id".
   * @param {Array} lista Array de objetos.
   * @param {string} id   Identificador buscado.
   * @returns {Object|null} El objeto encontrado o null.
   */
  AIPulse.buscarPorId = function (lista, id) {
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id) {
        return lista[i];
      }
    }
    return null;
  };

  /**
   * Obtiene los datos de una categoría (nombre y color) a partir de su id.
   * @param {Object} datos       Objeto completo de noticias.json.
   * @param {string} idCategoria Identificador de la categoría.
   * @returns {Object} Categoría encontrada o una genérica.
   */
  AIPulse.obtenerCategoria = function (datos, idCategoria) {
    return AIPulse.buscarPorId(datos.categorias, idCategoria) ||
      { id: idCategoria, nombre: idCategoria, color: "#397BFF" };
  };

  /**
   * Obtiene el nombre legible del tipo de fuente ("preprint" → "Preprint sin revisión por pares").
   * @param {Object} datos Objeto completo de noticias.json.
   * @param {string} idTipo Identificador del tipo.
   * @returns {string}
   */
  AIPulse.nombreTipoFuente = function (datos, idTipo) {
    var tipo = AIPulse.buscarPorId(datos.tiposFuente, idTipo);
    return tipo ? tipo.nombre : idTipo;
  };

  /* Nombres legibles de los tipos de modelo usados en modelos.json */
  AIPulse.TIPOS_MODELO = {
    lenguaje: "Lenguaje",
    voz: "Voz",
    imagen: "Imagen",
    ciencia: "Ciencia",
    embeddings: "Embeddings"
  };

  /**
   * Devuelve el nombre legible de un tipo de modelo ("voz" → "Voz").
   * @param {string} id Tipo de modelo de modelos.json.
   * @returns {string}
   */
  AIPulse.nombreTipoModelo = function (id) {
    return AIPulse.TIPOS_MODELO[id] || id;
  };

  /**
   * Calcula el tiempo de lectura aproximado (200 palabras por minuto).
   * @param {Object} noticia Noticia con el array "contenido".
   * @returns {number} Minutos (mínimo 1).
   */
  AIPulse.tiempoLectura = function (noticia) {
    var palabras = 0;
    for (var i = 0; i < noticia.contenido.length; i++) {
      palabras += noticia.contenido[i].split(/\s+/).length;
    }
    return Math.max(1, Math.round(palabras / 200));
  };

  /**
   * Comprueba que una dirección empieza por http:// o https://.
   * Medida de seguridad: impide usar enlaces del tipo "javascript:"
   * procedentes de datos externos.
   * @param {string} url Dirección a comprobar.
   * @returns {boolean}
   */
  AIPulse.esUrlSegura = function (url) {
    return typeof url === "string" && /^https?:\/\//i.test(url);
  };

  /**
   * Escapa los caracteres especiales de HTML. Solo se usa donde una
   * biblioteca exige una cadena HTML (las ventanas emergentes de
   * Leaflet); en el resto del proyecto el texto se inserta con .text().
   * @param {string} texto Texto original.
   * @returns {string} Texto seguro para insertar como HTML.
   */
  AIPulse.escaparHTML = function (texto) {
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  /**
   * Crea un icono de Material Symbols como elemento jQuery.
   * @param {string} nombre Nombre del icono (por ejemplo "bookmark").
   * @returns {jQuery} <span class="icono" aria-hidden="true">nombre</span>
   */
  AIPulse.icono = function (nombre) {
    return $("<span>", { "class": "icono", "aria-hidden": "true" }).text(nombre);
  };

  /**
   * Crea un bloque de estado (carga, vacío o error) para las zonas dinámicas.
   * @param {string} tipo    "vacio" o "error".
   * @param {string} titulo  Texto principal.
   * @param {string} detalle Texto secundario.
   * @returns {jQuery} Elemento listo para insertar con .append() o .html().
   */
  AIPulse.crearEstado = function (tipo, titulo, detalle) {
    var icono = tipo === "error" ? "error" : "search_off";
    return $("<div>", { "class": "estado estado--" + tipo, role: tipo === "error" ? "alert" : "status" })
      .append(AIPulse.icono(icono))
      .append($("<p>").append($("<strong>").text(titulo)))
      .append($("<p>").text(detalle));
  };

  /**
   * Muestra un aviso flotante temporal (toast) en la parte inferior.
   * Usa los efectos fadeIn(), delay() y fadeOut() de jQuery.
   * @param {string} texto Mensaje a mostrar.
   * @param {string} [icono] Nombre del icono (check_circle por defecto).
   * @returns {void}
   */
  AIPulse.notificar = function (texto, icono) {
    var $aviso = $("#aviso-flotante");
    $aviso.find(".icono").text(icono || "check_circle");
    $aviso.find(".aviso-flotante__texto").text(texto);
    // stop(true, true) cancela una animación anterior si se pulsa varias veces
    $aviso.stop(true, true).css("display", "flex").hide().fadeIn(200).delay(2200).fadeOut(400);
  };


  /* -------------------------------------------------------------------
     4. COMPORTAMIENTO COMÚN DE LA INTERFAZ
     $(function () { ... }) equivale a $(document).ready(): el código se
     ejecuta cuando el DOM está cargado (04_IWI.pdf, p. 17).
     ------------------------------------------------------------------- */
  $(function () {
    var $ventana = $(window);
    var $cabecera = $(".cabecera");
    var $nav = $("#nav-principal");
    var $botonMenu = $("#boton-menu");
    var $volverArriba = $("#volver-arriba");

    /* 4.1 Enlace activo del menú según la página actual.
       Cada <body> declara su página con data-pagina="..." */
    var pagina = $("body").data("pagina");
    $(".nav-principal__enlace[data-pagina='" + pagina + "']")
      .addClass("activo")
      .attr("aria-current", "page");

    /* 4.2 Fecha de consulta (hoy) en la barra superior */
    var hoy = new Date();
    var isoHoy = hoy.getFullYear() + "-" + (hoy.getMonth() + 1) + "-" + hoy.getDate();
    $("#fecha-hoy").text(AIPulse.formatearFecha(isoHoy, "larga"));

    /* 4.3 Fecha de la edición editorial: se lee del propio noticias.json,
       de modo que se actualiza sola al publicar una nueva edición */
    AIPulse.cargarJSON("noticias", function (datos) {
      $(".fecha-edicion").text(AIPulse.formatearFecha(datos.edicion, "larga"));
      // Terminal del pie: estado REAL calculado con los datos cargados
      var modo = window.location.protocol === "file:" ? "respaldo local (file://)" : "servidor web (AJAX)";
      $("#terminal-estado").text("estado: OK · " + datos.noticias.length + " noticias · " +
        datos.categorias.length + " categorías · modo: " + modo);
    }, function (motivo) {
      $("#terminal-estado").text("estado: ERROR al leer data/noticias.json (" + motivo + ")");
    });

    /* 4.4 Menú móvil: el botón abre y cierra la navegación con
       slideToggle() y actualiza aria-expanded para lectores de pantalla */
    $botonMenu.on("click", function () {
      var abierto = $botonMenu.attr("aria-expanded") === "true";
      $botonMenu.attr("aria-expanded", String(!abierto));
      $botonMenu.attr("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
      $botonMenu.find(".icono").text(abierto ? "menu" : "close");
      $nav.stop(true, true).slideToggle(220);
    });

    /* Al pulsar un enlace del menú en móvil, el menú se cierra */
    $nav.on("click", "a", function () {
      if ($botonMenu.is(":visible") && $botonMenu.attr("aria-expanded") === "true") {
        $botonMenu.trigger("click");
      }
    });

    /* Si se amplía la ventana a tamaño escritorio con el menú cerrado,
       se elimina el estilo en línea que dejó slideToggle() */
    $ventana.on("resize", function () {
      if ($ventana.width() > 1024) {
        $nav.removeAttr("style");
        $botonMenu.attr("aria-expanded", "false").find(".icono").text("menu");
      }
    });

    /* 4.5 Eventos de desplazamiento: sombra en la cabecera y botón de
       volver arriba (fadeIn/fadeOut) */
    var botonVisible = false;   // Evita repetir la animación en cada evento de scroll
    $ventana.on("scroll", function () {
      var desplazamiento = $ventana.scrollTop();
      $cabecera.toggleClass("cabecera--desplazada", desplazamiento > 10);
      if (desplazamiento > 600 && !botonVisible) {
        botonVisible = true;
        $volverArriba.stop(true, true).fadeIn(200);
      } else if (desplazamiento <= 600 && botonVisible) {
        botonVisible = false;
        $volverArriba.stop(true, true).fadeOut(200);
      }
    });

    /* 4.6 Volver arriba con una animación de jQuery */
    $volverArriba.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 450);
      $("#contenido").attr("tabindex", "-1").trigger("focus");
    });

    /* 4.7 Microinteracción del logotipo: al pasar el ratón por encima el
       lema cambia de color (eventos mouseenter/mouseleave, 04_IWI.pdf, p. 18) */
    $(".logo").on("mouseenter", function () {
      $(this).find(".logo__lema").css("color", "var(--cian)");
    }).on("mouseleave", function () {
      $(this).find(".logo__lema").css("color", "");
    });

    /* 4.8 Data Modules: foco de luz que sigue al cursor.
       En cada movimiento del ratón (evento mousemove) se calcula la
       posición del puntero dentro de la tarjeta restando su desplazamiento
       (.offset()) y se guarda en las variables CSS --x y --y con .css().
       Se usa delegación para que funcione en las tarjetas creadas por AJAX. */
    $(document).on("mousemove", ".tarjeta, .principal", function (evento) {
      var posicion = $(this).offset();
      $(this).css({
        "--x": (evento.pageX - posicion.left) + "px",
        "--y": (evento.pageY - posicion.top) + "px"
      });
    });

    /* 4.9 Aparición progresiva de las secciones al desplazarse.
       Se añade la clase .revelar (oculta) y, cuando la sección entra en
       la ventana, la clase .visible (transición CSS). El mapa se excluye
       porque Leaflet necesita medir su contenedor sin transformaciones. */
    var reducirMovimiento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducirMovimiento) {
      $(".seccion, .cabecera-pagina").not(":has(#map)").addClass("revelar");
    }

    /**
     * Marca como visibles las secciones cuya parte superior ya ha entrado
     * en el 90 % inferior de la ventana.
     * @returns {void}
     */
    function revelarSecciones() {
      var limite = $ventana.scrollTop() + $ventana.height() * 0.9;
      $(".revelar").not(".visible").each(function () {
        if ($(this).offset().top < limite) {
          $(this).addClass("visible");
        }
      });
    }
    revelarSecciones();
    $ventana.on("scroll resize", revelarSecciones);

    /* 4.10 Tecla Escape: cierra el menú móvil si está abierto */
    $(document).on("keydown", function (evento) {
      if (evento.key === "Escape" && $botonMenu.attr("aria-expanded") === "true") {
        $botonMenu.trigger("click").trigger("focus");
      }
    });
  });

})(jQuery, window.AIPulse);
