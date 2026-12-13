// Archivo principal que comparten todas las páginas, se carga justo después de jQuery
// Aquí está lo que usan todas las demás partes: la carga de datos por AJAX, las utilidades y el menú
// Modo estricto para que el navegador avise de errores que de otra forma pasarían desapercibidos
"use strict";

// Creamos un único objeto global llamado AIPulse para guardar todas nuestras funciones dentro
// Si preferencias.js ya lo había creado lo reutilizamos y si no empezamos con un objeto vacío
window.AIPulse = window.AIPulse || {};

// Función que se ejecuta sola nada más cargarse, así nuestras variables no se mezclan con las de otras librerías
// Le pasamos jQuery como $ y el objeto AIPulse para usarlos dentro con nombres cortos
(function ($, AIPulse) {

  // Rutas de los archivos JSON, son relativas para que funcionen igual en local y en GitHub Pages
  AIPulse.rutas = {
    noticias: "data/noticias.json",
    modelos: "data/modelos.json",
    timeline: "data/timeline.json",
    ubicaciones: "data/ubicaciones.json"
  };

  // Aquí se guardan los datos ya descargados para no pedir el mismo archivo dos veces
  AIPulse.datos = {};

  // Peticiones que están en curso, si dos partes piden el mismo JSON a la vez se espera a la primera
  var esperando = {};

  // Nombres de los meses para escribir las fechas en español
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
    "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  // Versión abreviada de los meses para las fechas cortas de las tarjetas
  var MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun", "jul",
    "ago", "sept", "oct", "nov", "dic"];

  // Función central de carga: pide un JSON con $.ajax y avisa con exito si sale bien o con fallo si sale mal
  // Sigue la estructura de AJAX vista en el tema 4: url, type, dataType, beforeSend, success, error y complete
  AIPulse.cargarJSON = function (clave, exito, fallo) {

    // Si ese archivo ya se descargó antes devolvemos la copia guardada y no hacemos otra petición
    if (AIPulse.datos[clave]) {
      exito(AIPulse.datos[clave]);
      return;
    }

    // Si ya hay una petición del mismo archivo en marcha nos ponemos a la cola y esperamos su respuesta
    if (esperando[clave]) {
      esperando[clave].push({ exito: exito, fallo: fallo });
      return;
    }

    // Abrimos la cola de espera con la primera petición
    esperando[clave] = [{ exito: exito, fallo: fallo }];

    // Esta función interna avisa a todos los que estaban esperando cuando llega la respuesta
    function resolver(correcto, resultado) {
      // Sacamos la cola y la borramos para que la próxima vez se pueda volver a pedir
      var cola = esperando[clave];
      delete esperando[clave];
      // Recorremos la cola y llamamos a exito o a fallo según cómo haya ido la petición
      for (var i = 0; i < cola.length; i++) {
        if (correcto) {
          cola[i].exito(resultado);
        } else if (typeof cola[i].fallo === "function") {
          cola[i].fallo(resultado);
        }
      }
    }

    // Petición AJAX con jQuery
    $.ajax({
      // Dirección del archivo que queremos
      url: AIPulse.rutas[clave],
      // Usamos GET porque solo leemos datos
      type: "GET",
      // Le decimos a jQuery que la respuesta es JSON para que la convierta en objeto automáticamente
      dataType: "json",

      // beforeSend se ejecuta justo antes de enviar la petición, lo usamos para dejar constancia en la consola
      beforeSend: function () {
        console.log("[AI PULSE] Solicitando " + AIPulse.rutas[clave]);
      },

      // success se ejecuta cuando la respuesta llega bien
      success: function (datos) {
        // Guardamos los datos en memoria y avisamos a quien los pidió
        AIPulse.datos[clave] = datos;
        resolver(true, datos);
      },

      // error se ejecuta si la petición falla
      error: function (xhr, estado) {

        // Al abrir la web con doble clic el navegador bloquea AJAX, en ese caso usamos la copia de data/respaldo.js
        var respaldo = window.AIPULSE_RESPALDO && window.AIPULSE_RESPALDO[clave];
        if (window.location.protocol === "file:" && respaldo) {
          // Lo dejamos escrito en la consola, mostramos el aviso en pantalla y seguimos con los datos de respaldo
          console.warn("[AI PULSE] AJAX bloqueado en file://. Se usa data/respaldo.js para " + clave);
          AIPulse.mostrarAvisoRespaldo();
          AIPulse.datos[clave] = respaldo;
          resolver(true, respaldo);
        // Si no estamos en local es un error de verdad y se lo pasamos a quien pidió los datos
        } else {
          console.error("[AI PULSE] Error al cargar " + clave + ": " + estado + " (" + xhr.status + ")");
          resolver(false, estado);
        }
      },

      // complete se ejecuta siempre al terminar, haya ido bien o mal
      complete: function () {
        console.log("[AI PULSE] Petición de " + clave + " finalizada");
      }
    });
  };

  // Muestra la franja que avisa de que se están usando los datos de respaldo
  AIPulse.mostrarAvisoRespaldo = function () {
    $("#aviso-respaldo").slideDown(250);
  };

  // Convierte una fecha en formato año mes día en texto legible, por ejemplo 13 de diciembre de 2026
  AIPulse.formatearFecha = function (iso, estilo) {
    // Si no nos llega un texto no hay nada que formatear
    if (typeof iso !== "string") {
      return "";
    }
    // Separamos año, mes y día usando el guion como separador
    var partes = iso.split("-");
    var anio = partes[0];
    // Al mes le restamos uno porque las listas empiezan a contar en cero
    var mes = parseInt(partes[1], 10) - 1;
    var dia = parseInt(partes[2], 10);
    // Si el mes no es válido devolvemos la fecha tal cual nos llegó
    if (isNaN(mes) || mes < 0 || mes > 11) {
      return iso;
    }

    // Algunas fechas solo tienen mes y año, en ese caso escribimos solo eso
    if (isNaN(dia)) {
      return MESES[mes] + " de " + anio;
    }
    // El estilo corto se usa en las tarjetas pequeñas, por ejemplo 13 dic 2026
    if (estilo === "corta") {
      return dia + " " + MESES_CORTOS[mes] + " " + anio;
    }
    // Por defecto devolvemos la fecha completa
    return dia + " de " + MESES[mes] + " de " + anio;
  };

  // Devuelve solo el mes y el año, se usa en la cronología
  AIPulse.mesAnio = function (iso) {
    var partes = iso.split("-");
    return MESES[parseInt(partes[1], 10) - 1] + " de " + partes[0];
  };

  // Lee un parámetro de la dirección de la página, por ejemplo el id en noticia.html?id=n001
  AIPulse.obtenerParametro = function (nombre) {
    // URLSearchParams es la herramienta del navegador para leer lo que va después del signo de interrogación
    var parametros = new URLSearchParams(window.location.search);
    return parametros.get(nombre);
  };

  // Construye el enlace a la página de detalle de una noticia
  AIPulse.urlNoticia = function (id) {
    // encodeURIComponent evita problemas si el id tuviera caracteres raros
    return "noticia.html?id=" + encodeURIComponent(id);
  };

  // Busca dentro de una lista el elemento que tiene el id indicado, si no lo encuentra devuelve null
  AIPulse.buscarPorId = function (lista, id) {
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id) {
        return lista[i];
      }
    }
    return null;
  };

  // Devuelve los datos de una categoría y si no existe inventa una básica para que la página no falle
  AIPulse.obtenerCategoria = function (datos, idCategoria) {
    return AIPulse.buscarPorId(datos.categorias, idCategoria) ||
      { id: idCategoria, nombre: idCategoria, color: "#397BFF" };
  };

  // Traduce el código del tipo de fuente a su nombre legible, por ejemplo Anuncio corporativo
  AIPulse.nombreTipoFuente = function (datos, idTipo) {
    var tipo = AIPulse.buscarPorId(datos.tiposFuente, idTipo);
    return tipo ? tipo.nombre : idTipo;
  };

  // Nombres legibles de los tipos de modelo que aparecen en el Model Tracker
  AIPulse.TIPOS_MODELO = {
    lenguaje: "Lenguaje",
    voz: "Voz",
    imagen: "Imagen",
    ciencia: "Ciencia",
    embeddings: "Embeddings"
  };

  // Devuelve el nombre legible de un tipo de modelo o el propio código si no lo conocemos
  AIPulse.nombreTipoModelo = function (id) {
    return AIPulse.TIPOS_MODELO[id] || id;
  };

  // Calcula los minutos de lectura contando las palabras de todos los párrafos
  AIPulse.tiempoLectura = function (noticia) {
    var palabras = 0;
    for (var i = 0; i < noticia.contenido.length; i++) {
      // Partimos cada párrafo por los espacios para contar sus palabras
      palabras += noticia.contenido[i].split(/\s+/).length;
    }
    // Suponemos unas 200 palabras por minuto y nunca mostramos menos de un minuto
    return Math.max(1, Math.round(palabras / 200));
  };

  // Comprueba que un enlace empieza por http o https antes de usarlo, así evitamos enlaces peligrosos
  AIPulse.esUrlSegura = function (url) {
    return typeof url === "string" && /^https?:\/\//i.test(url);
  };

  // Convierte los caracteres especiales de HTML en texto seguro para que nadie pueda inyectar código
  AIPulse.escaparHTML = function (texto) {
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  // Crea el elemento de un icono de Material Symbols, se oculta a los lectores de pantalla porque es decorativo
  AIPulse.icono = function (nombre) {
    return $("<span>", { "class": "icono", "aria-hidden": "true" }).text(nombre);
  };

  // Crea el mensaje que aparece cuando no hay resultados o cuando algo falla al cargar
  AIPulse.crearEstado = function (tipo, titulo, detalle) {
    // Elegimos el icono según si es un error o un simple aviso de búsqueda vacía
    var icono = tipo === "error" ? "error" : "search_off";
    // Los errores usan role alert para que los lectores de pantalla los anuncien enseguida
    return $("<div>", { "class": "estado estado--" + tipo, role: tipo === "error" ? "alert" : "status" })
      .append(AIPulse.icono(icono))
      .append($("<p>").append($("<strong>").text(titulo)))
      .append($("<p>").text(detalle));
  };

  // Muestra un aviso flotante unos segundos, por ejemplo al guardar una noticia
  AIPulse.notificar = function (texto, icono) {
    var $aviso = $("#aviso-flotante");
    // Ponemos el icono y el texto que nos pasan
    $aviso.find(".icono").text(icono || "check_circle");
    $aviso.find(".aviso-flotante__texto").text(texto);

    // stop cancela un aviso anterior, luego aparece con fadeIn, espera con delay y desaparece con fadeOut
    $aviso.stop(true, true).css("display", "flex").hide().fadeIn(200).delay(2200).fadeOut(400);
  };

  // Todo lo que hay a partir de aquí se ejecuta cuando el documento HTML ya está listo
  $(function () {
    // Guardamos en variables los elementos que vamos a usar varias veces para no buscarlos cada vez
    var $ventana = $(window);
    var $cabecera = $(".cabecera");
    var $nav = $("#nav-principal");
    var $botonMenu = $("#boton-menu");
    var $volverArriba = $("#volver-arriba");

    // Marcamos en el menú el enlace de la página actual, el body lleva un atributo data-pagina con su nombre
    var pagina = $("body").data("pagina");
    $(".nav-principal__enlace[data-pagina='" + pagina + "']")
      .addClass("activo")
      // aria-current le dice a los lectores de pantalla en qué página estamos
      .attr("aria-current", "page");

    // Escribimos la fecha de hoy en la barra superior
    var hoy = new Date();
    // getMonth empieza en cero, por eso le sumamos uno
    var isoHoy = hoy.getFullYear() + "-" + (hoy.getMonth() + 1) + "-" + hoy.getDate();
    $("#fecha-hoy").text(AIPulse.formatearFecha(isoHoy, "larga"));

    // La fecha de la edición se lee del propio JSON de noticias
    AIPulse.cargarJSON("noticias", function (datos) {
      $(".fecha-edicion").text(AIPulse.formatearFecha(datos.edicion, "larga"));
    });

    // Botón del menú en móvil: abre o cierra la navegación
    $botonMenu.on("click", function () {
      // Leemos si ahora mismo está abierto mirando su atributo aria-expanded
      var abierto = $botonMenu.attr("aria-expanded") === "true";
      // Cambiamos el estado, el texto accesible y el icono del botón
      $botonMenu.attr("aria-expanded", String(!abierto));
      $botonMenu.attr("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
      $botonMenu.find(".icono").text(abierto ? "menu" : "close");
      // slideToggle despliega o recoge el menú con una animación vertical
      $nav.stop(true, true).slideToggle(220);
    });

    // Al pulsar un enlace del menú móvil, el menú se cierra solo
    $nav.on("click", "a", function () {
      if ($botonMenu.is(":visible") && $botonMenu.attr("aria-expanded") === "true") {
        $botonMenu.trigger("click");
      }
    });

    // Si la ventana se hace grande quitamos los estilos del menú móvil para que se vea el menú normal
    $ventana.on("resize", function () {
      if ($ventana.width() > 1024) {
        $nav.removeAttr("style");
        $botonMenu.attr("aria-expanded", "false").find(".icono").text("menu");
      }
    });

    // Al hacer scroll la cabecera cambia de estilo y aparece el botón de volver arriba
    // Esta variable recuerda si el botón ya se ve para no repetir la animación en cada movimiento
    var botonVisible = false;
    $ventana.on("scroll", function () {
      // scrollTop nos dice cuántos píxeles hemos bajado
      var desplazamiento = $ventana.scrollTop();
      // Pasados 10 píxeles la cabecera se compacta
      $cabecera.toggleClass("cabecera--desplazada", desplazamiento > 10);
      // Pasados 600 píxeles aparece el botón de volver arriba y si volvemos a subir desaparece
      if (desplazamiento > 600 && !botonVisible) {
        botonVisible = true;
        $volverArriba.stop(true, true).fadeIn(200);
      } else if (desplazamiento <= 600 && botonVisible) {
        botonVisible = false;
        $volverArriba.stop(true, true).fadeOut(200);
      }
    });

    // Botón de volver arriba: sube con una animación y lleva el foco al contenido para quien navega con teclado
    $volverArriba.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 450);
      $("#contenido").attr("tabindex", "-1").trigger("focus");
    });

    // Pequeño detalle al pasar el ratón por el logotipo: el eslogan cambia de color
    $(".logo").on("mouseenter", function () {
      $(this).find(".logo__lema").css("color", "var(--cian)");
    }).on("mouseleave", function () {
      $(this).find(".logo__lema").css("color", "");
    });

    // La tecla Escape cierra el menú móvil si está abierto y devuelve el foco al botón
    $(document).on("keydown", function (evento) {
      if (evento.key === "Escape" && $botonMenu.attr("aria-expanded") === "true") {
        $botonMenu.trigger("click").trigger("focus");
      }
    });
  });

// Fin de la función, le pasamos jQuery y el objeto AIPulse
})(jQuery, window.AIPulse);
