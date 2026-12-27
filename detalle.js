
// =====================================
// DATOS DE LOS EVENTOS
// =====================================

const eventos = {

    concierto: {
        titulo: "Concierto de música en directo",
        categoria: "Música",
        imagen: "img/concierto.png",
        descripcion: "Disfruta de una experiencia musical en directo con artistas y grupos que llenarán de música y ambiente la localidad.",
        fecha: "15 de diciembre de 2026",
        localidad: "Malpica de Bergantiños"
    },

    exposicion: {
        titulo: "Arte y cultura gallega",
        categoria: "Exposición",
        imagen: "img/exposicion.png",
        descripcion: "Descubre una muestra de arte y cultura gallega con obras de artistas que reflejan la identidad y creatividad de nuestra tierra.",
        fecha: "18 de diciembre de 2026",
        localidad: "A Coruña"
    },

    teatro: {
        titulo: "Representación teatral",
        categoria: "Teatro",
        imagen: "img/teatro.png",
        descripcion: "Disfruta de una representación teatral en la que la interpretación y la cultura se unen para ofrecer una experiencia diferente.",
        fecha: "20 de diciembre de 2026",
        localidad: "Carballo"
    }

};


// =====================================
// IDENTIFICAR EL EVENTO SELECCIONADO
// =====================================

// Obtener el identificador de la URL
const parametros = new URLSearchParams(window.location.search);
const idEvento = parametros.get("id");

// Buscar los datos del evento
const evento = eventos[idEvento];

// =====================================
// GESTIÓN SEGURA DEL ALMACENAMIENTO
// =====================================

// Recuperar datos de localStorage de forma segura
function recuperarDatos(clave) {

    try {

        const datos = JSON.parse(localStorage.getItem(clave));

        return Array.isArray(datos) ? datos : [];

    } catch (error) {

        console.error("Error al recuperar " + clave + ":", error);
        return [];

    }

}

// Guardar datos de forma segura
function guardarDatos(clave, datos) {

    try {

        localStorage.setItem(clave, JSON.stringify(datos));
        return true;

    } catch (error) {

        console.error("Error al guardar " + clave + ":", error);
        return false;

    }

}


// =====================================
// MOSTRAR EL EVENTO SELECCIONADO
// =====================================

if (evento) {

    const tituloEvento = document.getElementById("titulo-evento");
    const imagenEvento = document.getElementById("imagen-evento");
    const descripcionEvento = document.getElementById("descripcion-evento");
    const fechaEvento = document.getElementById("fecha-evento");
    const localidadEvento = document.getElementById("localidad-evento");
    const categoriaInformacion = document.getElementById("categoria-informacion");

    // Mostrar el título
    if (tituloEvento) {
        tituloEvento.textContent = evento.titulo;
    }

    // Mostrar la imagen
    if (imagenEvento) {

        imagenEvento.src = evento.imagen;
        imagenEvento.alt = evento.titulo;

        // Tratamiento especial de la imagen del teatro
        if (idEvento === "teatro") {

            imagenEvento.classList.add("teatro");
            imagenEvento.style.setProperty(
                "object-fit",
                "contain",
                "important"
            );

            imagenEvento.style.setProperty(
                "object-position",
                "center center",
                "important"
            );

            imagenEvento.style.backgroundColor = "#F5F7FB";

        }

    }

    // Mostrar la información del evento
    if (descripcionEvento) {
        descripcionEvento.textContent = evento.descripcion;
    }

    if (fechaEvento) {
        fechaEvento.textContent = evento.fecha;
    }

    if (localidadEvento) {
        localidadEvento.textContent = evento.localidad;
    }

    if (categoriaInformacion) {
        categoriaInformacion.textContent = evento.categoria;
    }

} else {

    // Mostrar un mensaje si el evento no existe
    const tituloEvento = document.getElementById("titulo-evento");

    if (tituloEvento) {
        tituloEvento.textContent = "Evento no encontrado";
    }

    // Evitar que se pueda reservar un evento inexistente
    const formularioReserva = document.getElementById("formulario-reserva");

    if (formularioReserva) {
        formularioReserva.style.display = "none";
    }

}


// =====================================
// FAVORITOS EN LA PANTALLA DE DETALLE
// =====================================

// Obtener el botón de favoritos
const botonFavoritoDetalle = document.getElementById(
    "boton-favorito-detalle"
);

// Recuperar los favoritos guardados
let favoritosDetalle = recuperarDatos("favoritos");

// Conservar únicamente identificadores de texto y evitar duplicados
favoritosDetalle = [...new Set(
    favoritosDetalle.filter(function(id) {
        return typeof id === "string";
    })
)];

// Comprobar si el evento existe y tiene botón de favoritos
if (evento && botonFavoritoDetalle) {

    // Actualizar el botón de favoritos
    function actualizarFavoritoDetalle() {

        const estaGuardado = favoritosDetalle.includes(idEvento);

        if (estaGuardado) {

            botonFavoritoDetalle.textContent = "♥ Añadido a mi lista";

        } else {

            botonFavoritoDetalle.textContent = "♡ Añadir a mi lista";

        }

        botonFavoritoDetalle.setAttribute(
            "aria-pressed",
            String(estaGuardado)
        );

    }

    // Mostrar el estado inicial
    actualizarFavoritoDetalle();

    // Añadir o quitar el evento de favoritos
    botonFavoritoDetalle.addEventListener("click", function() {

        if (favoritosDetalle.includes(idEvento)) {

            favoritosDetalle = favoritosDetalle.filter(function(id) {
                return id !== idEvento;
            });

        } else {

            favoritosDetalle.push(idEvento);

        }

        // Guardar los cambios
        if (guardarDatos("favoritos", favoritosDetalle)) {
            actualizarFavoritoDetalle();
        }

    });

    // Actualizar favoritos si cambian desde otra pestaña
    window.addEventListener("storage", function(event) {

        if (event.key === "favoritos") {

            favoritosDetalle = recuperarDatos("favoritos");

            favoritosDetalle = [...new Set(
                favoritosDetalle.filter(function(id) {
                    return typeof id === "string";
                })
            )];

            actualizarFavoritoDetalle();

        }

    });

}


// =====================================
// SISTEMA DE RESERVAS
// =====================================

// Obtener el formulario
const formularioReserva = document.getElementById("formulario-reserva");

// Recuperar las reservas guardadas
let reservas = recuperarDatos("reservas");

// Conservar únicamente registros válidos
reservas = reservas.filter(function(reserva) {
    return reserva !== null && typeof reserva === "object";
});

// =====================================
// GESTIONAR EL ENVÍO DEL FORMULARIO
// =====================================

if (formularioReserva && evento) {

    formularioReserva.addEventListener("submit", function(e) {

        e.preventDefault();

        // Comprobar que los campos cumplen las validaciones HTML
        if (!formularioReserva.checkValidity()) {

            formularioReserva.reportValidity();
            return;

        }

        // Obtener los datos introducidos
        const nombre = document.getElementById("nombre-reserva").value.trim();
        const email = document.getElementById("email-reserva").value.trim();
        const plazas = Number(
            document.getElementById("plazas-reserva").value
        );

        // Validar los datos antes de crear la reserva
        if (
            nombre === "" ||
            email === "" ||
            !Number.isInteger(plazas) ||
            plazas <= 0
        ) {

            formularioReserva.reportValidity();
            return;

        }

        // Crear una nueva reserva
        const nuevaReserva = {

            id: Date.now() + "-" + Math.random().toString(36).slice(2, 9),

            evento: idEvento,
            titulo: evento.titulo,
            nombre: nombre,
            email: email,
            plazas: plazas,
            fecha: evento.fecha,
            localidad: evento.localidad,
            fechaReserva: new Date().toLocaleString("es-ES")

        };

        // Guardar la reserva
        reservas.push(nuevaReserva);

        if (!guardarDatos("reservas", reservas)) {

            // Revertir el cambio si no se pudo guardar
            reservas.pop();

            const mensajeError = document.getElementById("mensaje-reserva");

            if (mensajeError) {
                mensajeError.textContent =
                    "No se pudo guardar la reserva. Inténtalo de nuevo.";
            }

            return;

        }

        // Actualizar la lista de reservas
        mostrarMisReservas();

        // Mostrar confirmación
        const mensajeReserva = document.getElementById("mensaje-reserva");

        if (mensajeReserva) {

            mensajeReserva.textContent =
                "¡Reserva realizada correctamente!";

        }

        // Limpiar el formulario
        formularioReserva.reset();

    });

}


// =====================================
// MOSTRAR MIS RESERVAS
// =====================================

function mostrarMisReservas() {

    const listaReservas = document.getElementById("lista-reservas");

    if (!listaReservas) {
        return;
    }

    // Limpiar el contenido anterior
    listaReservas.innerHTML = "";

    // Mostrar mensaje cuando no hay reservas
    if (reservas.length === 0) {

        listaReservas.textContent =
            "Todavía no has realizado ninguna reserva.";

        return;

    }

    // Crear una tarjeta por cada reserva
    reservas.forEach(function(reserva) {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-reserva");

        // Información de la reserva
        const informacion = document.createElement("p");

        informacion.textContent =
            reserva.titulo + " | " +
            reserva.fecha + " | " +
            reserva.localidad + " | " +
            reserva.plazas + " plaza(s)";

        tarjeta.appendChild(informacion);

        // Crear botón para cancelar
        const botonCancelar = document.createElement("button");

        botonCancelar.type = "button";
        botonCancelar.textContent = "Cancelar reserva";

        // Accesibilidad del botón
        botonCancelar.setAttribute(
            "aria-label",
            "Cancelar reserva de " + reserva.titulo
        );

        // Cancelar la reserva
        botonCancelar.addEventListener("click", function() {

            reservas = reservas.filter(function(elemento) {
                return elemento.id !== reserva.id;
            });

            // Guardar los cambios
            if (guardarDatos("reservas", reservas)) {

                mostrarMisReservas();

            }

        });

        tarjeta.appendChild(botonCancelar);

        listaReservas.appendChild(tarjeta);

    });

}


// =====================================
// INICIALIZAR LAS RESERVAS
// =====================================

// Mostrar las reservas guardadas al abrir la página
mostrarMisReservas();
