$(function () {


  // =====================
  // MODO OSCURO
  // =====================
  $("#toggleTheme").on("click", function () {
    $("body").toggleClass("dark");

    $(this).text(
      $("body").hasClass("dark") ? "Modo claro" : "Modo oscuro"
    );
  });

  // =====================
  // TAMAÑO DE LETRA
  // =====================
  let font = 16;
  const min = 14, max = 22;

  $(".font-btn").on("click", function () {
    const action = $(this).data("action");

    if (action === "increase" && font < max) font++;
    if (action === "decrease" && font > min) font--;
    if (action === "reset") font = 16;

    $("body").css("font-size", font + "px");
  });

  // =====================
  // VALIDACIÓN FORMULARIO
  // =====================
  if ($("#contactForm").length) {

    function setError(id, msg) {
      const $input = $("#" + id);
      const $error = $(`[data-error-for='${id}']`);

      if (msg) {
        $input.addClass("error");
        $error.text(msg);
      } else {
        $input.removeClass("error");
        $error.text("");
      }
    }

    function validarNombre() {
      const v = $("#nombre").val().trim();
      const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
      if (!v) return setError("nombre", "Ingresá tu nombre.");
      if (!soloLetras.test(v))
        return setError("nombre", "No puede llevar números.");
      setError("nombre", "");
      return true;
    }

    function validarEmail() {
      const v = $("#email").val().trim();
      const r = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!v) return setError("email", "Ingresá tu email.");
      if (!r.test(v)) return setError("email", "Email no válido.");
      setError("email", "");
      return true;
    }

    function validarMensaje() {
      const v = $("#mensaje").val().trim();
      if (!v) return setError("mensaje", "Escribí un mensaje.");
      if (v.length < 5)
        return setError("mensaje", "Mínimo 5 caracteres.");
      setError("mensaje", "");
      return true;
    }

    $("#nombre").blur(validarNombre);
    $("#email").blur(validarEmail);
    $("#mensaje").blur(validarMensaje);

    $("#contactForm").on("submit", function (e) {
      e.preventDefault();

      const ok =
        validarNombre() &&
        validarEmail() &&
        validarMensaje();

      if (ok) {
        $("#formSuccess").fadeIn();
        this.reset();
      } else {
        $("#formSuccess").hide();
      }
    });
  }
});
