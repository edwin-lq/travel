/* Espera a que todo el contenido del DOM cargue por completo antes de ejecutar el código */
document.addEventListener("DOMContentLoaded", () => {
    
    // -------------------------------------------------------------
    // INTERACTIVIDAD 1: Autoselección de destino al hacer clic en un paquete
    // -------------------------------------------------------------
    const botonesPaquete = document.querySelectorAll(".seleccionar-paquete");
    const selectDestino = document.getElementById("destinoSelect");
    const seccionContacto = document.getElementById("contacto");

    botonesPaquete.forEach((boton) => {
        boton.addEventListener("click", () => {
            // Extrae el valor del atributo data-destino del botón presionado
            const destinoElegido = boton.getAttribute("data-destino");
            // Coloca ese valor automáticamente en el selector del formulario
            selectDestino.value = destinoElegido;
            // Desplaza la página de forma fluida directamente hacia la sección de contacto
            seccionContacto.scrollIntoView({ behavior: "smooth" });
        });
    });

    // -------------------------------------------------------------
    // INTERACTIVIDAD 2: Validación estricta del formulario de contacto
    // -------------------------------------------------------------
    const formulario = document.getElementById("formContacto");
    const alerta = document.getElementById("alertaFormulario");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault(); // Evita que el navegador recargue la página por defecto

        const nombre = document.getElementById("nombre");
        const correo = document.getElementById("correo");
        const destino = document.getElementById("destinoSelect");
        const mensaje = document.getElementById("mensaje");

        let esValido = true;

        // Validación del campo Nombre (mínimo 3 caracteres)
        if (nombre.value.trim().length < 3) {
            nombre.classList.add("is-invalid");
            esValido = false;
        } else {
            nombre.classList.remove("is-invalid");
            nombre.classList.add("is-valid");
        }

        // Validación del campo Correo utilizando Expresión Regular (Regex)
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(correo.value.trim())) {
            correo.classList.add("is-invalid");
            esValido = false;
        } else {
            correo.classList.remove("is-invalid");
            correo.classList.add("is-valid");
        }

        // Validación de selección obligatoria de Destino
        if (destino.value === "") {
            destino.classList.add("is-invalid");
            esValido = false;
        } else {
            destino.classList.remove("is-invalid");
            destino.classList.add("is-valid");
        }

        // Validación del campo Mensaje (mínimo 10 caracteres)
        if (mensaje.value.trim().length < 10) {
            mensaje.classList.add("is-invalid");
            esValido = false;
        } else {
            mensaje.classList.remove("is-invalid");
            mensaje.classList.add("is-valid");
        }

        // Mostrar alertas visuales según el resultado de la validación
        alerta.classList.remove("d-none", "alert-danger", "alert-success");

        if (esValido) {
            // Si todo es correcto, muestra mensaje de éxito y limpia el formulario
            alerta.classList.add("alert-success");
            alerta.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i><strong>¡Consulta enviada con éxito, ${nombre.value.trim()}!</strong> Nos contactaremos contigo sobre el paquete <em>${destino.value}</em>.`;
            formulario.reset();
            // Remueve las clases de validación verde para dejar limpio el formulario
            [nombre, correo, destino, mensaje].forEach(campo => campo.classList.remove("is-valid"));
        } else {
            // Si hay errores, muestra mensaje de advertencia en rojo
            alerta.classList.add("alert-danger");
            alerta.innerHTML = `<i class="bi bi-exclamation-triangle-fill me-2"></i>Por favor, corrige los campos marcados en rojo antes de enviar.`;
        }
    });
});