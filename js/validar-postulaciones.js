document.addEventListener("DOMContentLoaded", () => {

  //obteniendo los elementos del formulario para trabajar
  const formulario = document.getElementById("form-postulacion");
  if (!formulario) return;

  const inputId = document.getElementById("postulacion_id");
  const selectCandidato = document.getElementById("candidato_id");
  const selectVacante = document.getElementById("vacante_id");
  const inputFecha = document.getElementById("fecha_postulacion");
  const selectEstado = document.getElementById("estado");
  const textareaMensaje = document.getElementById("mensaje");

  const campos = [
    selectCandidato,
    selectVacante,
    inputFecha,
    selectEstado,
    textareaMensaje,
  ];

  // Caja para el mensaje general al final del formulario
  const cajaMensaje = document.createElement("div");
  cajaMensaje.style.display = "none";
  cajaMensaje.style.padding = "12px 16px";
  cajaMensaje.style.marginTop = "16px";
  cajaMensaje.style.borderRadius = "6px";
  cajaMensaje.style.fontWeight = "600";
  formulario.appendChild(cajaMensaje);

  // Postulaciones ya registradas para testeo
  const postulacionesExistentes = [
    { id: "POST-001", candidato: "1", vacante: "101" },
    { id: "POST-002", candidato: "2", vacante: "102" },
    { id: "POST-003", candidato: "3", vacante: "103" },
    { id: "POST-004", candidato: "4", vacante: "104" },
    { id: "POST-005", candidato: "1", vacante: "104" },
  ];
// Variable para controlar si se debe mantener el mensaje después de un reset
  let mantenerMensaje = false;

// Función para determinar si estamos en modo edición en el formulario, basándose en la presencia de un parámetro id en la URL 
  function esModoEdicion() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("id") || inputId.value.trim() !== "") {
      return true;
    }
    return false;
  }

  // Función para mostrar un mensaje en la parte inferior del formulario
  function mostrarMensajeGeneral(texto, tipo) {
    cajaMensaje.textContent = texto;
    cajaMensaje.style.display = "block";

    if (tipo === "error") {
      cajaMensaje.style.backgroundColor = "#fdecea";
      cajaMensaje.style.color = "#b71c1c";
      cajaMensaje.style.border = "1px solid #f44336";
    } else {
      cajaMensaje.style.backgroundColor = "#e8f5e9";
      cajaMensaje.style.color = "#1b5e20";
      cajaMensaje.style.border = "1px solid #4caf50";
    }
  }

  // Función para ocultar el mensaje general
  function ocultarMensajeGeneral() {
    cajaMensaje.style.display = "none";
    cajaMensaje.textContent = "";
  }

  // Función para obtener o crear un elemento para mostrar errores junto a un campo
  function obtenerCajaError(campo) {
    let small = campo.parentElement.querySelector(".error-campo-js");
    if (!small) {
      small = document.createElement("small");
      small.className = "error-campo-js";
      small.style.display = "block";
      small.style.color = "#b71c1c";
      small.style.marginTop = "4px";
      small.style.fontWeight = "600";
      campo.parentElement.appendChild(small);
    }
    return small;
  }

  // Función para marcar un campo como inválido y mostrar un mensaje de error
  function marcarError(campo, mensaje) {
    const small = obtenerCajaError(campo);
    small.textContent = mensaje;
    small.style.display = "block";
    campo.style.borderColor = "#b71c1c";
  }

  // Función para marcar un campo como válido y ocultar el mensaje de error
  function marcarValido(campo) {
    const small = obtenerCajaError(campo);
    small.textContent = "";
    small.style.display = "none";
    campo.style.borderColor = "#2e7d32";
  }

  // Función para validar que los campos select tenga un valor seleccionado
  function validarSelect(campo, mensajeError) {
    if (campo.value.trim() === "") {
      marcarError(campo, mensajeError);
      return false;
    }
    marcarValido(campo);
    return true;
  }


  // Función para validar que no exista una postulación duplicada
  function validarSinDuplicado() {
    const cand = selectCandidato.value.trim();
    const vac = selectVacante.value.trim();
    if (cand === "" || vac === "") return true;

    const idActual = inputId.value.trim();

    for (const p of postulacionesExistentes) {
      if (p.candidato === cand && p.vacante === vac && p.id !== idActual) {
        marcarError(
          selectVacante,
          "Este candidato ya se encuentra postulado a la vacante seleccionada."
        );
        return false;
      }
    }

    marcarValido(selectVacante);
    return true;
  }


  // Función para validar la fecha de postulación
  function validarFecha() {
    const valor = inputFecha.value.trim();
    if (valor === "") {
      marcarError(inputFecha, "La fecha de postulación es obligatoria.");
      return false;
    }

    const hoy = new Date().toISOString().split("T")[0];
    if (valor > hoy) {
      marcarError(
        inputFecha,
        "La fecha de postulación no puede ser posterior a la fecha actual."
      );
      return false;
    }

    marcarValido(inputFecha);
    return true;
  }

  // Función para validar el estado de la postulación si estamos en edicion o creando una nueva
  function validarEstado() {
    if (!esModoEdicion()) {
      selectEstado.value = "en_revision";
      return true;
    }

    const estadosValidos = ["en_revision", "aceptada", "rechazada"];
    if (!estadosValidos.includes(selectEstado.value.trim())) {
      marcarError(selectEstado, "Seleccione un estado válido.");
      return false;
    }

    marcarValido(selectEstado);
    return true;
  }


  // Función para validar el mensaje de presentación del postulante, asegurando que no esté vacío y cumpla con los límites de caracteres
  function validarMensaje() {
    const valor = textareaMensaje.value.trim();

    if (valor === "") {
      marcarError(textareaMensaje, "El mensaje de presentación es obligatorio.");
      return false;
    }
    if (valor.length < 15) {
      marcarError(textareaMensaje, "El mensaje debe tener al menos 15 caracteres.");
      return false;
    }
    if (valor.length > 500) {
      marcarError(textareaMensaje, "El mensaje no puede superar los 500 caracteres.");
      return false;
    }

    marcarValido(textareaMensaje);
    return true;
  }

  // Para que el formulario se valide en tiempo real conforme vamos llenandolo usando eventos
  selectCandidato.addEventListener("change", () => {
    if (validarSelect(selectCandidato, "Seleccione un candidato.")) {
      validarSinDuplicado();
    }
  });

  selectVacante.addEventListener("change", () => {
    if (validarSelect(selectVacante, "Seleccione una vacante disponible.")) {
      validarSinDuplicado();
    }
  });

  inputFecha.addEventListener("change", validarFecha);
  selectEstado.addEventListener("change", validarEstado);
  textareaMensaje.addEventListener("blur", validarMensaje);

  // Limpiar errores y bordes al presionar Limpiar
  formulario.addEventListener("reset", () => {
    setTimeout(() => {
      if (!mantenerMensaje) {
        ocultarMensajeGeneral();
      }
      mantenerMensaje = false;

      formulario.querySelectorAll(".error-campo-js").forEach((el) => {
        el.textContent = "";
        el.style.display = "none";
      });

      campos.forEach((campo) => {
        campo.style.borderColor = "";
      });

      if (!esModoEdicion()) {
        selectEstado.value = "en_revision";
      }
    }, 0);
  });

  // Final validación completa al enviar
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    ocultarMensajeGeneral();

    const vCandidato = validarSelect(selectCandidato, "Seleccione un candidato.");
    const vVacante = validarSelect(selectVacante, "Seleccione una vacante disponible.");

    let vSinDuplicado = true;
    if (vCandidato && vVacante) {
      vSinDuplicado = validarSinDuplicado();
    }

    const vFecha = validarFecha();
    const vEstado = validarEstado();
    const vMensaje = validarMensaje();

    if (!vCandidato || !vVacante || !vSinDuplicado || !vFecha || !vEstado || !vMensaje) {
      mostrarMensajeGeneral(
        "Error: Por favor corrija los campos inválidos o faltantes antes de continuar.",
        "error"
      );
      return;
    }

    if (esModoEdicion()) {
      mostrarMensajeGeneral(
        "¡Cambios validados correctamente! La postulación está lista para actualizarse.",
        "exito"
      );
    } else {
      mantenerMensaje = true;
      formulario.reset();
      mostrarMensajeGeneral(
        "¡Postulación validada correctamente! Todos los datos cumplen con las reglas establecidas.",
        "exito"
      );
    }
  });
});
