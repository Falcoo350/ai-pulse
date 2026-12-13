// Preferencias del usuario: el tema claro u oscuro y la lista de noticias guardadas en Mis noticias
// Se carga en la cabecera de cada página para aplicar el tema antes de que se pinte nada y evitar un parpadeo

// Modo estricto para detectar errores comunes
"use strict";

// Usamos el mismo objeto global AIPulse que main.js, si todavía no existe lo creamos aquí
window.AIPulse = window.AIPulse || {};

// Función que se ejecuta sola para que nuestras variables queden encerradas y no choquen con otras
(function ($, AIPulse) {

  // Nombres con los que guardamos los datos en el localStorage del navegador
  var CLAVE_TEMA = "aipulse-tema";
  var CLAVE_GUARDADAS = "aipulse-guardadas";

  // Copia en memoria por si el navegador no deja usar localStorage, por ejemplo en modo privado
  var memoria = { tema: null, guardadas: [] };

  // Lee un valor del localStorage y si el navegador lo bloquea devuelve null sin romper la página
  function leer(clave) {
    try {
      return window.localStorage.getItem(clave);
    } catch (error) {
      return null;
    }
  }

  // Guarda un valor en el localStorage y si no se puede solo avisa en la consola
  function escribir(clave, valor) {
    try {
      window.localStorage.setItem(clave, valor);
    } catch (error) {
      console.warn("[AI PULSE] localStorage no disponible; la preferencia solo durará esta visita.");
    }
  }

  // Aplica el tema poniendo el atributo data-tema en la etiqueta html, el CSS cambia los colores según ese atributo
  AIPulse.aplicarTema = function (tema) {
    // Cualquier valor que no sea oscuro se trata como claro, así nadie puede meter un valor raro
    var valido = tema === "oscuro" ? "oscuro" : "claro";
    document.documentElement.setAttribute("data-tema", valido);
    memoria.tema = valido;
  };

  // Devuelve el tema que está puesto ahora, por defecto el claro
  AIPulse.temaActual = function () {
    return memoria.tema || "claro";
  };

  // Nada más cargar el archivo aplicamos el tema que el usuario eligió la última vez
  AIPulse.aplicarTema(leer(CLAVE_TEMA));

  // Objeto con todas las operaciones sobre las noticias guardadas
  AIPulse.guardadas = {

    // Devuelve la lista de ids guardados
    obtener: function () {
      var texto = leer(CLAVE_GUARDADAS);
      // Si no hay nada en localStorage usamos la copia en memoria
      if (texto === null) {
        return memoria.guardadas.slice();
      }
      // Lo guardado es texto, así que lo convertimos a lista con JSON.parse
      try {
        var lista = JSON.parse(texto);
        var limpia = [];
        // Solo aceptamos ids con el formato correcto, una n y tres cifras, para ignorar datos manipulados
        if (Array.isArray(lista)) {
          for (var i = 0; i < lista.length; i++) {

            if (typeof lista[i] === "string" && /^n\d{3}$/.test(lista[i])) {
              limpia.push(lista[i]);
            }
          }
        }
        return limpia;
      // Si el texto guardado está roto devolvemos una lista vacía en vez de fallar
      } catch (error) {
        return [];
      }
    },

    // Guarda la lista en memoria y en localStorage convertida a texto con JSON.stringify
    guardarLista: function (lista) {
      memoria.guardadas = lista.slice();
      escribir(CLAVE_GUARDADAS, JSON.stringify(lista));
    },

    // Dice si una noticia ya está guardada
    contiene: function (id) {
      return this.obtener().indexOf(id) !== -1;
    },

    // Si la noticia no estaba la añade al principio y si estaba la quita, devuelve true cuando se ha añadido
    alternar: function (id) {
      var lista = this.obtener();
      var posicion = lista.indexOf(id);
      if (posicion === -1) {
        lista.unshift(id);
      } else {
        lista.splice(posicion, 1);
      }
      this.guardarLista(lista);
      return posicion === -1;
    },

    // Borra todas las noticias guardadas
    vaciar: function () {
      this.guardarLista([]);
    }
  };

  // Pone al día todos los botones de guardar de la página y el contador de la cabecera
  AIPulse.sincronizarGuardadas = function () {
    var lista = AIPulse.guardadas.obtener();
    // Recorremos cada botón con each y miramos si su noticia está en la lista
    $(".boton-guardar").each(function () {
      var $boton = $(this);
      var guardada = lista.indexOf(String($boton.data("id"))) !== -1;
      // Cambiamos su clase, su estado accesible aria-pressed y el texto que aparece al pasar el ratón
      $boton.toggleClass("guardada", guardada)
        .attr("aria-pressed", String(guardada))
        .attr("title", guardada ? "Quitar de Mis noticias" : "Guardar en Mis noticias");
    });
    // El número del contador se actualiza y el CSS lo oculta cuando vale cero
    $(".insignia-guardadas").text(lista.length).attr("data-valor", lista.length);
  };

  // Dibuja dentro del panel lateral la lista de noticias guardadas
  AIPulse.pintarPanelGuardadas = function () {
    var $cuerpo = $("#panel-guardadas-cuerpo");
    var ids = AIPulse.guardadas.obtener();

    // Si no hay ninguna mostramos un mensaje que explica cómo guardar noticias
    if (ids.length === 0) {
      $cuerpo.html(AIPulse.crearEstado("vacio", "Todavía no has guardado noticias",
        "Pulsa el icono del marcador en cualquier noticia para leerla más tarde. Se guarda solo en este navegador."));
      return;
    }

    // Necesitamos los titulares e imágenes, así que pedimos el JSON de noticias
    AIPulse.cargarJSON("noticias", function (datos) {
      var $lista = $("<ul>", { "class": "lista-guardadas" });
      // Por cada id guardado buscamos su noticia y creamos una fila con imagen, titular y botón de quitar
      $.each(ids, function (indice, id) {
        var noticia = AIPulse.buscarPorId(datos.noticias, id);
        // Si una noticia ya no existe en el JSON simplemente la saltamos
        if (!noticia) {
          return;
        }
        var $item = $("<li>", { "class": "item-guardado" })
          // El ancho y el alto van con attr porque jQuery los convertiría en estilos si los pasáramos en el objeto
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
    // Si el JSON no se puede cargar mostramos un mensaje de error dentro del panel
    }, function () {
      $cuerpo.html(AIPulse.crearEstado("error", "No se pudieron cargar tus noticias", "Inténtalo de nuevo más tarde."));
    });
  };

  // Cuando la página ya está lista enlazamos los botones
  $(function () {
    var $botonTema = $("#boton-tema");
    var $panel = $("#panel-guardadas");
    var $capa = $("#capa-fondo");
    // Guardamos qué elemento tenía el foco al abrir el panel para devolvérselo al cerrarlo
    var elementoAnterior = null;

    // Cambia el icono y los textos del botón de tema según el tema actual
    function actualizarBotonTema() {
      var oscuro = AIPulse.temaActual() === "oscuro";
      $botonTema.find(".icono").text(oscuro ? "light_mode" : "dark_mode");
      $botonTema.attr("aria-label", oscuro ? "Activar modo claro" : "Activar modo oscuro");
      $botonTema.attr("title", oscuro ? "Modo claro" : "Modo oscuro");
    }

    // Dejamos el botón de tema y los botones de guardar en su estado correcto desde el principio
    actualizarBotonTema();
    AIPulse.sincronizarGuardadas();

    // Clic en el botón de tema: cambiamos al contrario, lo guardamos y avisamos con un mensaje
    $botonTema.on("click", function () {
      var nuevo = AIPulse.temaActual() === "oscuro" ? "claro" : "oscuro";
      AIPulse.aplicarTema(nuevo);
      escribir(CLAVE_TEMA, nuevo);
      actualizarBotonTema();
      AIPulse.notificar(nuevo === "claro" ? "Modo claro activado" : "Modo oscuro activado", nuevo === "claro" ? "light_mode" : "dark_mode");
    });

    // Clic en cualquier botón de guardar, se usa delegación con document porque muchas tarjetas se crean después
    $(document).on("click", ".boton-guardar", function () {
      var $boton = $(this);
      var id = String($boton.data("id"));
      // alternar nos dice si la noticia se ha añadido o se ha quitado
      var guardada = AIPulse.guardadas.alternar(id);

      AIPulse.sincronizarGuardadas();

      // Añadimos una pequeña animación al botón y la quitamos a los 400 milisegundos
      $boton.addClass("pulso");
      setTimeout(function () {
        $boton.removeClass("pulso");
      }, 400);

      // Mensaje flotante distinto según si se ha guardado o eliminado
      AIPulse.notificar(guardada ? "Noticia guardada en Mis noticias" : "Noticia eliminada de Mis noticias",
        guardada ? "bookmark_added" : "bookmark_remove");

      // Si el panel está abierto lo redibujamos para que refleje el cambio
      if ($panel.hasClass("abierto")) {
        AIPulse.pintarPanelGuardadas();
      }
    });

    // Abre el panel de Mis noticias
    function abrirPanel() {
      // Recordamos dónde estaba el foco
      elementoAnterior = document.activeElement;
      AIPulse.pintarPanelGuardadas();
      // La clase abierto hace que el panel entre desde el lateral con una transición de CSS
      $panel.addClass("abierto").attr("aria-hidden", "false");
      // La capa oscura de fondo aparece con fadeIn
      $capa.fadeIn(200);
      $(".abrir-guardadas").attr("aria-expanded", "true");
      // Bloqueamos el scroll de la página mientras el panel está abierto
      $("body").css("overflow", "hidden");

      // Esperamos a que termine la animación para mover el foco al botón de cerrar
      setTimeout(function () {
        $panel.find(".cerrar-panel").trigger("focus");
      }, 360);
    }

    // Cierra el panel, quita la capa, devuelve el scroll y vuelve a poner el foco donde estaba
    function cerrarPanel() {
      $panel.removeClass("abierto").attr("aria-hidden", "true");
      $capa.fadeOut(200);
      $(".abrir-guardadas").attr("aria-expanded", "false");
      $("body").css("overflow", "");
      if (elementoAnterior) {
        $(elementoAnterior).trigger("focus");
      }
    }

    // Todos los botones y enlaces que abren Mis noticias comparten la clase abrir-guardadas
    $(".abrir-guardadas").on("click", function (evento) {
      // preventDefault evita que el enlace salte a otra parte de la página
      evento.preventDefault();
      abrirPanel();
    });

    // El panel se cierra con su botón de cerrar o pulsando sobre la capa oscura
    $panel.on("click", ".cerrar-panel", cerrarPanel);
    $capa.on("click", cerrarPanel);

    // La tecla Escape también cierra el panel
    $(document).on("keydown", function (evento) {
      if (evento.key === "Escape" && $panel.hasClass("abierto")) {
        cerrarPanel();
      }
    });

    // Botón para quitar una noticia concreta desde dentro del panel
    $panel.on("click", ".quitar-guardada", function () {
      AIPulse.guardadas.alternar(String($(this).data("id")));
      AIPulse.sincronizarGuardadas();
      AIPulse.pintarPanelGuardadas();
      AIPulse.notificar("Noticia eliminada de Mis noticias", "bookmark_remove");
    });

    // Botón para vaciar la lista entera, pide confirmación antes de borrar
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

// Fin de la función, le pasamos jQuery y el objeto AIPulse
})(jQuery, window.AIPulse);
