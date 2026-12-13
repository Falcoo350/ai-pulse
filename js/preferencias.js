/* =====================================================================
   AI PULSE · preferencias.js
   ---------------------------------------------------------------------
   Preferencias del usuario guardadas en el navegador con localStorage
   (almacenamiento en el cliente, 06_IWI.pdf, p. 17 y 21):
     1. Tema de color (oscuro o claro).
     2. "Mis noticias": lista de noticias guardadas por el usuario.

   Este archivo se carga en el <head> justo después de jQuery para que
   el tema se aplique ANTES de que se pinte la página y no se produzca
   un destello del tema contrario.

   Seguridad y privacidad: solo se guardan el nombre del tema y una
   lista de identificadores de noticias (por ejemplo ["n001","n008"]).
   No se almacena ningún dato personal y nada sale del navegador.
   Como localStorage es accesible desde JavaScript (06_IWI.pdf, p. 17),
   los datos leídos se validan antes de usarse.
   ===================================================================== */

"use strict";

window.AIPulse = window.AIPulse || {};

(function ($, AIPulse) {

  /* Claves con las que se guardan los datos en localStorage */
  var CLAVE_TEMA = "aipulse-tema";
  var CLAVE_GUARDADAS = "aipulse-guardadas";

  /* Copia en memoria por si el navegador bloquea localStorage
     (por ejemplo, en algunos modos de navegación privada). */
  var memoria = { tema: null, guardadas: [] };


  /* -------------------------------------------------------------------
     1. ACCESO SEGURO A localStorage
     ------------------------------------------------------------------- */

  /**
   * Lee un valor de localStorage sin provocar errores si está bloqueado.
   * @param {string} clave Clave que se quiere leer.
   * @returns {string|null} Valor guardado o null.
   */
  function leer(clave) {
    try {
      return window.localStorage.getItem(clave);
    } catch (error) {
      return null;
    }
  }

  /**
   * Guarda un valor en localStorage; si falla, solo se conserva en memoria.
   * @param {string} clave Clave del dato.
   * @param {string} valor Texto que se guarda.
   * @returns {void}
   */
  function escribir(clave, valor) {
    try {
      window.localStorage.setItem(clave, valor);
    } catch (error) {
      console.warn("[AI PULSE] localStorage no disponible; la preferencia solo durará esta visita.");
    }
  }


  /* -------------------------------------------------------------------
     2. TEMA CLARO / OSCURO
     ------------------------------------------------------------------- */

  /**
   * Aplica un tema añadiendo el atributo data-tema al elemento <html>.
   * Las variables CSS de style.css cambian automáticamente.
   * @param {string} tema "claro" u "oscuro".
   * @returns {void}
   */
  AIPulse.aplicarTema = function (tema) {
    var valido = tema === "oscuro" ? "oscuro" : "claro";   // Validación del dato leído
    document.documentElement.setAttribute("data-tema", valido);
    memoria.tema = valido;
  };

  /**
   * Devuelve el tema actual.
   * @returns {string} "oscuro" o "claro".
   */
  AIPulse.temaActual = function () {
    return memoria.tema || "claro";
  };

  /* Se aplica inmediatamente (antes de cargar el <body>). El tema claro
     («papel y tinta») es el predeterminado; el oscuro es opcional. */
  AIPulse.aplicarTema(leer(CLAVE_TEMA));


  /* -------------------------------------------------------------------
     3. "MIS NOTICIAS" (noticias guardadas)
     ------------------------------------------------------------------- */
  AIPulse.guardadas = {

    /**
     * Devuelve el array de identificadores guardados.
     * JSON.parse convierte el texto guardado en un array; si el contenido
     * no es válido, se descarta y se devuelve un array vacío.
     * @returns {string[]}
     */
    obtener: function () {
      var texto = leer(CLAVE_GUARDADAS);
      if (texto === null) {
        return memoria.guardadas.slice();
      }
      try {
        var lista = JSON.parse(texto);
        var limpia = [];
        if (Array.isArray(lista)) {
          for (var i = 0; i < lista.length; i++) {
            // Solo se aceptan identificadores con el formato n + 3 cifras
            if (typeof lista[i] === "string" && /^n\d{3}$/.test(lista[i])) {
              limpia.push(lista[i]);
            }
          }
        }
        return limpia;
      } catch (error) {
        return [];
      }
    },

    /**
     * Guarda el array completo (JSON.stringify lo convierte en texto).
     * @param {string[]} lista Identificadores de noticias.
     * @returns {void}
     */
    guardarLista: function (lista) {
      memoria.guardadas = lista.slice();
      escribir(CLAVE_GUARDADAS, JSON.stringify(lista));
    },

    /**
     * Indica si una noticia está guardada.
     * @param {string} id Identificador de la noticia.
     * @returns {boolean}
     */
    contiene: function (id) {
      return this.obtener().indexOf(id) !== -1;
    },

    /**
     * Añade la noticia si no estaba o la quita si ya estaba.
     * @param {string} id Identificador de la noticia.
     * @returns {boolean} true si queda guardada, false si se ha quitado.
     */
    alternar: function (id) {
      var lista = this.obtener();
      var posicion = lista.indexOf(id);
      if (posicion === -1) {
        lista.unshift(id);           // Las más recientes, primero
      } else {
        lista.splice(posicion, 1);
      }
      this.guardarLista(lista);
      return posicion === -1;
    },

    /**
     * Vacía la lista de noticias guardadas.
     * @returns {void}
     */
    vaciar: function () {
      this.guardarLista([]);
    }
  };

  /**
   * Sincroniza el aspecto de todos los botones de guardar de la página y
   * el contador de la cabecera con la lista guardada. Las páginas lo
   * llaman después de generar tarjetas dinámicamente.
   * @returns {void}
   */
  AIPulse.sincronizarGuardadas = function () {
    var lista = AIPulse.guardadas.obtener();
    $(".boton-guardar").each(function () {
      var $boton = $(this);
      var guardada = lista.indexOf(String($boton.data("id"))) !== -1;
      $boton.toggleClass("guardada", guardada)
        .attr("aria-pressed", String(guardada))
        .attr("title", guardada ? "Quitar de Mis noticias" : "Guardar en Mis noticias");
    });
    $(".insignia-guardadas").text(lista.length).attr("data-valor", lista.length);
  };

  /**
   * Dibuja el contenido del panel lateral "Mis noticias".
   * Necesita noticias.json para conocer titular e imagen de cada id.
   * @returns {void}
   */
  AIPulse.pintarPanelGuardadas = function () {
    var $cuerpo = $("#panel-guardadas-cuerpo");
    var ids = AIPulse.guardadas.obtener();

    if (ids.length === 0) {
      $cuerpo.html(AIPulse.crearEstado("vacio", "Todavía no has guardado noticias",
        "Pulsa el icono del marcador en cualquier noticia para leerla más tarde. Se guarda solo en este navegador."));
      return;
    }

    AIPulse.cargarJSON("noticias", function (datos) {
      var $lista = $("<ul>", { "class": "lista-guardadas" });
      $.each(ids, function (indice, id) {
        var noticia = AIPulse.buscarPorId(datos.noticias, id);
        if (!noticia) {
          return;   // Si una noticia desaparece del JSON, se ignora
        }
        var $item = $("<li>", { "class": "item-guardado" })
          .append($("<img>", { src: noticia.imagen, alt: "", loading: "lazy" }).attr({ width: 72, height: 48 }))
          .append($("<a>", { href: AIPulse.urlNoticia(noticia.id) }).text(noticia.titular))
          .append(
            $("<button>", {
              type: "button",
              "class": "boton-icono boton-icono--pequeno quitar-guardada",
              "data-id": noticia.id,
              "aria-label": "Quitar de Mis noticias: " + noticia.titular
            }).append(AIPulse.icono("close"))
          );
        $lista.append($item);
      });
      $cuerpo.empty().append($lista);
    }, function () {
      $cuerpo.html(AIPulse.crearEstado("error", "No se pudieron cargar tus noticias", "Inténtalo de nuevo más tarde."));
    });
  };


  /* -------------------------------------------------------------------
     4. EVENTOS (cuando el DOM está listo)
     ------------------------------------------------------------------- */
  $(function () {
    var $botonTema = $("#boton-tema");
    var $panel = $("#panel-guardadas");
    var $capa = $("#capa-fondo");
    var elementoAnterior = null;   // Para devolver el foco al cerrar el panel

    /**
     * Actualiza el icono y la etiqueta accesible del botón de tema.
     * @returns {void}
     */
    function actualizarBotonTema() {
      var oscuro = AIPulse.temaActual() === "oscuro";
      $botonTema.find(".icono").text(oscuro ? "light_mode" : "dark_mode");
      $botonTema.attr("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
      $botonTema.attr("title", oscuro ? "Modo claro" : "Modo oscuro");
    }

    actualizarBotonTema();
    AIPulse.sincronizarGuardadas();

    /* Clic en el botón de tema: alterna, guarda y actualiza el botón */
    $botonTema.on("click", function () {
      var nuevo = AIPulse.temaActual() === "oscuro" ? "claro" : "oscuro";
      AIPulse.aplicarTema(nuevo);
      escribir(CLAVE_TEMA, nuevo);
      actualizarBotonTema();
      AIPulse.notificar(nuevo === "claro" ? "Modo claro activado" : "Modo oscuro activado", nuevo === "claro" ? "light_mode" : "dark_mode");
    });

    /* Delegación de eventos: .on("click", ".boton-guardar") funciona
       también con los botones creados más tarde por AJAX */
    $(document).on("click", ".boton-guardar", function () {
      var $boton = $(this);
      var id = String($boton.data("id"));
      var guardada = AIPulse.guardadas.alternar(id);

      AIPulse.sincronizarGuardadas();
      // Animación breve: se añade la clase y se retira tras 400 ms
      $boton.addClass("pulso");
      setTimeout(function () {
        $boton.removeClass("pulso");
      }, 400);

      AIPulse.notificar(guardada ? "Noticia guardada en Mis noticias" : "Noticia eliminada de Mis noticias",
        guardada ? "bookmark_added" : "bookmark_remove");

      if ($panel.hasClass("abierto")) {
        AIPulse.pintarPanelGuardadas();
      }
    });

    /**
     * Abre el panel lateral de "Mis noticias".
     * @returns {void}
     */
    function abrirPanel() {
      elementoAnterior = document.activeElement;
      AIPulse.pintarPanelGuardadas();
      $panel.addClass("abierto").attr("aria-hidden", "false");
      $capa.fadeIn(200);
      $(".abrir-guardadas").attr("aria-expanded", "true");
      $("body").css("overflow", "hidden");          // Evita desplazar la página de fondo
      // El foco se mueve al botón de cerrar cuando termina la transición
      // de entrada (350 ms): antes el panel aún es invisible y no lo admite
      setTimeout(function () {
        $panel.find(".cerrar-panel").trigger("focus");
      }, 360);
    }

    /**
     * Cierra el panel y devuelve el foco al botón que lo abrió.
     * @returns {void}
     */
    function cerrarPanel() {
      $panel.removeClass("abierto").attr("aria-hidden", "true");
      $capa.fadeOut(200);
      $(".abrir-guardadas").attr("aria-expanded", "false");
      $("body").css("overflow", "");
      if (elementoAnterior) {
        $(elementoAnterior).trigger("focus");
      }
    }

    $(".abrir-guardadas").on("click", function (evento) {
      evento.preventDefault();
      abrirPanel();
    });

    $panel.on("click", ".cerrar-panel", cerrarPanel);
    $capa.on("click", cerrarPanel);

    $(document).on("keydown", function (evento) {
      if (evento.key === "Escape" && $panel.hasClass("abierto")) {
        cerrarPanel();
      }
    });

    /* Quitar una noticia concreta desde el panel */
    $panel.on("click", ".quitar-guardada", function () {
      AIPulse.guardadas.alternar(String($(this).data("id")));
      AIPulse.sincronizarGuardadas();
      AIPulse.pintarPanelGuardadas();
      AIPulse.notificar("Noticia eliminada de Mis noticias", "bookmark_remove");
    });

    /* Vaciar la lista completa, con confirmación previa */
    $("#vaciar-guardadas").on("click", function () {
      if (AIPulse.guardadas.obtener().length === 0) {
        return;
      }
      if (window.confirm("¿Quieres eliminar todas las noticias guardadas?")) {
        AIPulse.guardadas.vaciar();
        AIPulse.sincronizarGuardadas();
        AIPulse.pintarPanelGuardadas();
      }
    });
  });

})(jQuery, window.AIPulse);
