/* ==========================================================================
   ARCHIVO: js/postulacion-form.js
   DESCRIPCIÓN: Controla el modo Crear vs. Editar en postulacion-crear.html.
                - En modo Crear: deja "En revisión" por defecto, visible y
                  deshabilitado (no editable).
                - En modo Editar: habilita el campo Estado y precarga los datos
                  de la fila seleccionada.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const selectEstado = document.getElementById("estado");

    // Si existe el parámetro "id", el formulario se abre en modo Edición
    if (id) {
        document.title = "Editar Postulación #" + id + " | Bolsa de Empleo Universitaria";

        const tituloSeccion = document.getElementById("titulo-seccion");
        const tituloFormulario = document.getElementById("titulo-formulario");
        const btnGuardar = document.getElementById("btn-guardar");
        const inputId = document.getElementById("postulacion_id");

        if (tituloSeccion) tituloSeccion.textContent = "Editar Postulación (#" + id + ")";
        if (tituloFormulario) tituloFormulario.textContent = "Editar Datos de la Postulación";
        if (btnGuardar) btnGuardar.textContent = "Guardar Cambios";
        if (inputId) inputId.value = id;

        // Habilitar el campo Estado en modo Edición
        if (selectEstado) {
            selectEstado.disabled = false;
        }

        // Cargar valores de la fila en cada campo del formulario
        const candidato = params.get("candidato");
        const vacante = params.get("vacante");
        const fecha = params.get("fecha");
        const estado = params.get("estado");
        const mensaje = params.get("mensaje");

        if (candidato) document.getElementById("candidato_id").value = candidato;
        if (vacante) document.getElementById("vacante_id").value = vacante;
        if (fecha) document.getElementById("fecha_postulacion").value = fecha;
        if (estado && selectEstado) selectEstado.value = estado;
        if (mensaje) document.getElementById("mensaje").value = mensaje;
    } else {
        // Modo Crear: Estado visible, seleccionado en "En revisión" y bloqueado
        if (selectEstado) {
            selectEstado.value = "en_revision";
            selectEstado.disabled = true;
        }
    }
});
