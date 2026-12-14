/* Ejecuta la lógica una vez que el árbol DOM está completamente cargado */
document.addEventListener("DOMContentLoaded", () => {

    // -------------------------------------------------------------
    // 1. AUTOCOMPLETADO DEL FORMULARIO DESDE LAS TARJETAS DE PAQUETES
    // -------------------------------------------------------------
    const botonesPaquete = document.querySelectorAll(".seleccionar-paquete");
    const selectDestino = document.getElementById("destinoSelect");
    const seccionContacto = document.getElementById("contacto");

    botonesPaquete.forEach((boton) => {
        boton.addEventListener("click", () => {
            const destinoElegido = boton.getAttribute("data-destino");
            selectDestino.value = destinoElegido;
            selectDestino.classList.remove("is-invalid");
            selectDestino.classList.add("is-valid");
            seccionContacto.scrollIntoView({ behavior: "smooth" });
        });
    });

    // -------------------------------------------------------------
    // 2. CARGA DINÁMICA DE DATOS EN EL MODAL DE BOOTSTRAP 5
    // -------------------------------------------------------------
    const modalElemento = document.getElementById("modalDetallePaquete");
    let paqueteActualModal = "";

    if (modalElemento) {
        modalElemento.addEventListener("show.bs.modal", (event) => {
            const disparador = event.relatedTarget;
            if (!disparador) return;

            const titulo = disparador.getAttribute("data-titulo");
            const duracion = disparador.getAttribute("data-duracion");
            const precio = disparador.getAttribute("data-precio");
            const incluye = disparador.getAttribute("data-incluye");

            paqueteActualModal = `${titulo} (${precio})`;

            document.getElementById("modalTituloPaquete").textContent = titulo;
            document.getElementById("modalDuracionPaquete").textContent = duracion;
            document.getElementById("modalPrecioPaquete").textContent = precio;
            document.getElementById("modalIncluyePaquete").textContent = incluye;
        });
    }

    const btnModalCotizar = document.getElementById("btnModalCotizar");
    if (btnModalCotizar && modalElemento) {
        btnModalCotizar.addEventListener("click", () => {
            const instanciaModal = bootstrap.Modal.getInstance(modalElemento);
            if (instanciaModal) {
                instanciaModal.hide();
            }
            if (paqueteActualModal) {
                selectDestino.value = paqueteActualModal;
            }
            seccionContacto.scrollIntoView({ behavior: "smooth" });
        });
    }

    // -------------------------------------------------------------
    // 3. VALIDACIÓN DEL FORMULARIO DE CONTACTO Y FEEDBACK VISUAL
    // -------------------------------------------------------------
    const formulario = document.getElementById("formContacto");
    const alerta = document.getElementById("alertaFormulario");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nombre = document.getElementById("nombre");
        const correo = document.getElementById("correo");
        const destino = document.getElementById("destinoSelect");
        const mensaje = document.getElementById("mensaje");

        let esValido = true;

        // Validar nombre (mínimo 3 caracteres)
        if (nombre.value.trim().length < 3) {
            nombre.classList.add("is-invalid");
            nombre.classList.remove("is-valid");
            esValido = false;
        } else {
            nombre.classList.remove("is-invalid");
            nombre.classList.add("is-valid");
        }

        // Validar correo electrónico
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(correo.value.trim())) {
            correo.classList.add("is-invalid");
            correo.classList.remove("is-valid");
            esValido = false;
        } else {
            correo.classList.remove("is-invalid");
            correo.classList.add("is-valid");
        }

        // Validar selección de paquete/destino
        if (destino.value === "") {
            destino.classList.add("is-invalid");
            destino.classList.remove("is-valid");
            esValido = false;
        } else {
            destino.classList.remove("is-invalid");
            destino.classList.add("is-valid");
        }

        // Validar mensaje (mínimo 10 caracteres)
        if (mensaje.value.trim().length < 10) {
            mensaje.classList.add("is-invalid");
            mensaje.classList.remove("is-valid");
            esValido = false;
        } else {
            mensaje.classList.remove("is-invalid");
            mensaje.classList.add("is-valid");
        }

        alerta.classList.remove("d-none", "alert-danger", "alert-success");

        if (esValido) {
            alerta.classList.add("alert-success");
            alerta.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i><strong>¡Consulta enviada con éxito, ${nombre.value.trim()}!</strong> Te contactaremos sobre <em>${destino.value}</em>.`;
            formulario.reset();
            [nombre, correo, destino, mensaje].forEach((campo) => {
                campo.classList.remove("is-valid", "is-invalid");
            });
        } else {
            alerta.classList.add("alert-danger");
            alerta.innerHTML = `<i class="bi bi-exclamation-triangle-fill me-2"></i>Por favor, revisa los campos marcados en rojo antes de enviar.`;
        }
    });
});