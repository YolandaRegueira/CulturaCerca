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
// MOSTRAR EL EVENTO SELECCIONADO
// =====================================

// Obtener el identificador de la URL
const parametros = new URLSearchParams(window.location.search);
const idEvento = parametros.get("id");

// Buscar los datos del evento
const evento = eventos[idEvento];

// Comprobar que el evento existe
if (evento) {

    document.getElementById("titulo-evento").textContent = evento.titulo;

    document.getElementById("categoria-evento").textContent = evento.categoria;

    document.getElementById("imagen-evento").src = evento.imagen;

    document.getElementById("descripcion-evento").textContent = evento.descripcion;

    document.getElementById("fecha-evento").textContent = evento.fecha;

    document.getElementById("localidad-evento").textContent = evento.localidad;

    document.getElementById("categoria-informacion").textContent = evento.categoria;

} else {

    document.getElementById("titulo-evento").textContent = "Evento no encontrado";

}
// =====================================
// FAVORITOS EN LA PANTALLA DE DETALLE
// =====================================

// Obtener el botón de favoritos
const botonFavoritoDetalle = document.getElementById("boton-favorito-detalle");

// Recuperar los favoritos guardados
let favoritosDetalle = JSON.parse(localStorage.getItem("favoritos")) || [];

// Comprobar si el evento ya está guardado
if (evento && botonFavoritoDetalle) {

    // Actualizar el texto del botón
    function actualizarFavoritoDetalle() {

        if (favoritosDetalle.includes(idEvento)) {
            botonFavoritoDetalle.textContent = "♥ Añadido a mi lista";
        } else {
            botonFavoritoDetalle.textContent = "♡ Añadir a mi lista";
        }

    }

    actualizarFavoritoDetalle();

    // Añadir o quitar el evento
    botonFavoritoDetalle.addEventListener("click", function() {

        if (favoritosDetalle.includes(idEvento)) {

            favoritosDetalle = favoritosDetalle.filter(function(id) {
                return id !== idEvento;
            });

        } else {

            favoritosDetalle.push(idEvento);

        }

        // Guardar los cambios
        localStorage.setItem("favoritos", JSON.stringify(favoritosDetalle));

        actualizarFavoritoDetalle();

    });

}

// =====================================
// SISTEMA DE RESERVAS
// =====================================

// Obtener el formulario
const formularioReserva = document.getElementById("formulario-reserva");

// Recuperar las reservas guardadas
let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

// Gestionar el envío del formulario
if (formularioReserva && evento) {

    formularioReserva.addEventListener("submit", function(e) {

        e.preventDefault();

        // Obtener los datos introducidos
        const nombre = document.getElementById("nombre-reserva").value.trim();
        const email = document.getElementById("email-reserva").value.trim();
        const plazas = document.getElementById("plazas-reserva").value;

        // Crear la reserva
        const nuevaReserva = {
            id: Date.now(),
            evento: idEvento,
            titulo: evento.titulo,
            nombre: nombre,
            email: email,
            plazas: Number(plazas),
            fecha: evento.fecha,
            localidad: evento.localidad,
            fechaReserva: new Date().toLocaleString()
        };

        // Guardar la reserva
        reservas.push(nuevaReserva);

        localStorage.setItem("reservas", JSON.stringify(reservas));
        mostrarMisReservas();

        // Mostrar confirmación
        document.getElementById("mensaje-reserva").textContent =
            "¡Reserva realizada correctamente!";

        // Limpiar el formulario
        formularioReserva.reset();

    });

}
// =====================================
// MOSTRAR MIS RESERVAS
// =====================================

function mostrarMisReservas() {

    const listaReservas = document.getElementById("lista-reservas");

    if (!listaReservas) return;

    listaReservas.innerHTML = "";

    if (reservas.length === 0) {
        listaReservas.textContent = "Todavía no has realizado ninguna reserva.";
        return;
    }

    reservas.forEach(function(reserva) {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-reserva");

        const informacion = document.createElement("p");

        informacion.textContent =
            reserva.titulo + " | " +
            reserva.fecha + " | " +
            reserva.localidad + " | " +
            reserva.plazas + " plaza(s)";

        // Añadir la información de la reserva
tarjeta.appendChild(informacion);

// Crear botón para cancelar
const botonCancelar = document.createElement("button");

botonCancelar.textContent = "Cancelar reserva";

botonCancelar.addEventListener("click", function() {

    reservas = reservas.filter(function(elemento) {
        return elemento !== reserva;
    });

    localStorage.setItem("reservas", JSON.stringify(reservas));

    mostrarMisReservas();

});

tarjeta.appendChild(botonCancelar);

listaReservas.appendChild(tarjeta);

    });

}
// Mostrar las reservas guardadas al abrir la página
mostrarMisReservas();