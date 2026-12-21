// Tarea 11 · Tablón de avisos con jQuery
// Traduce a jQuery, bloque a bloque, lo que hace js/vanilla.js: la página tiene que funcionar igual.
// En este archivo, nada de querySelector, addEventListener ni classList: todo con jQuery.
// En los manejadores de jQuery, function y $(this); en los métodos de los arrays, flechas, como siempre.

let avisos = [...AVISOS];   // una copia: los datos de partida no se tocan


// ============================================================
// Bloque 0 · Pintar los avisos (MODELO: viene hecho)
// ============================================================
// Compáralo con el bloque 0 de vanilla.js: es lo mismo, con menos de la mitad de líneas.

// Crea el <article> de un aviso y lo devuelve como objeto jQuery (no lo mete en la página)
function crearAviso(aviso) {
  const etiqueta = $("<span>")
    .addClass("badge me-1 " + COLORES[aviso.categoria])
    .text(aviso.categoria);

  const titulo = $("<strong>").text(aviso.titulo);

  const texto = $("<p>")
    .addClass("mb-0 text-body-secondary")
    .text(aviso.texto);

  const borrar = $("<button>", {
    type: "button",
    class: "btn-close",
    "aria-label": "Borrar el aviso"
  });

  const contenido = $("<div>")
    .addClass("flex-grow-1")
    .append(etiqueta, titulo, texto);

  const cuerpo = $("<div>")
    .addClass("card-body py-2 d-flex gap-2")
    .append(contenido, borrar);

  return $("<article>")
    .addClass("aviso card mb-2")
    .attr("data-id", aviso.id)
    .append(cuerpo);
}

function pintarAvisos() {
  $("#lista").empty().append(avisos.map(crearAviso));
  actualizarContador();
}



// ============================================================
// Bloque 1 · Seleccionar y cambiar  (ejercicio 1)
// ============================================================

// El número de avisos en la etiqueta y el mensaje «No hay avisos» si no queda ninguno
function actualizarContador() {
const total = $(".aviso").length;

  $("#total").text(total);

  $("#sinAvisos").toggleClass("d-none", total > 0);
}

// Todos los avisos, más claros
function marcarTodosLeidos() {
 $(".aviso").addClass("opacity-50");

  console.log("Marcados como leídos:", $(".aviso").length);
}


// ============================================================
// Cuando el documento está preparado
// ============================================================
$(function () {
  pintarAvisos();
  $("#marcarLeidos").on("click", marcarTodosLeidos);   // así se engancha un evento con jQuery


  // ----------------------------------------------------------
  // Bloque 2 · Eventos  (ejercicio 2)
  // ----------------------------------------------------------
   $(".tamano").on("click", function () {

    const clase = $(this).data("clase");

    $("#lista").removeClass("small fs-5");

    if (clase !== "") {
      $("#lista").addClass(clase);
    }

    $(this).addClass("active").siblings().removeClass("active");

    console.log("Tamaño:", $(this).text());
  });


  $("#buscar").on("input", function () {

    const texto = $(this).val().trim().toLowerCase();

    $(".aviso").each(function () {

      const coincide = $(this).text().toLowerCase().includes(texto);

      $(this).toggle(coincide);
    });
  });


  // ----------------------------------------------------------
  // Bloque 3 · Formulario  (ejercicio 3)
  // ----------------------------------------------------------
   $("#abrirNuevo").on("click", function () {

    $("#panelNuevo").slideToggle();
  });


  $("#tituloAviso").on("input", function () {

    $(this).removeClass("is-invalid");
  });


  $("#formAviso").on("submit", function (e) {

    e.preventDefault();

    const titulo = $("#tituloAviso").val().trim();

    $("#tituloAviso").toggleClass("is-invalid", titulo === "");

    if (titulo === "") {
      return;
    }

    const aviso = {
      id: Date.now(),
      titulo: titulo,
      categoria: $("#categoriaAviso").val(),
      texto: $("#textoAviso").val().trim()
    };

    avisos.unshift(aviso);

    $("#lista").prepend(crearAviso(aviso));

    actualizarContador();

    this.reset();

    $("#panelNuevo").slideUp();

    console.log("Aviso publicado:", aviso);
  });


  // ----------------------------------------------------------
  // Bloque 4 · Preguntas frecuentes  (ejercicio 4)
  // ----------------------------------------------------------
  // TODO: on("click") en las .pregunta:
 $(".pregunta").on("click", function () {

    const abierta = $(this).attr("aria-expanded") === "true";

    $(".pregunta")
      .attr("aria-expanded", "false")
      .find(".signo")
      .text("+");

    $(".respuesta").slideUp();

    if (!abierta) {

      $(this).attr("aria-expanded", "true");

      $(this).find(".signo").text("−");

      $(this).next().slideDown();
    }
  });

  // ----------------------------------------------------------
  // Bloque 5 · Borrar con efecto  (ejercicio 5)
  // ----------------------------------------------------------
   $("#lista").on("click", ".btn-close", function () {

    const aviso = $(this).closest(".aviso");

    const id = aviso.data("id");

    avisos = avisos.filter((a) => a.id !== id);

    aviso.fadeOut(300, function () {

      $(this).remove();

      actualizarContador();
    });

    console.log("Aviso borrado:", id);
  });

});
