// Selecciona el formulario
const formulario = document.querySelector("#formulario-contacto");

// Comprueba que el formulario exista
if (formulario) {
    const mensajeFormulario = document.querySelector("#mensaje-formulario");

    // Valida el formulario al enviarlo
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        // Oculta el mensaje anterior
        mensajeFormulario.classList.add("d-none");

        if (!formulario.checkValidity()) {
            evento.stopPropagation();
            formulario.classList.add("was-validated");

            // Dirige el foco al primer campo incorrecto
            const primerCampoInvalido = formulario.querySelector(":invalid");

            if (primerCampoInvalido) {
                primerCampoInvalido.focus();
            }

            return;
        }

        // Muestra la confirmación
        formulario.classList.remove("was-validated");
        formulario.reset();
        mensajeFormulario.classList.remove("d-none");
        mensajeFormulario.focus();
    });
}