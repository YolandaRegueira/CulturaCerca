
// =====================================
// BUSCADOR DE EVENTOS
// =====================================

// Obtener los elementos del buscador
const campoBusqueda = document.getElementById("buscar-evento");
const campoCategoria = document.getElementById("categoria");
const campoFecha = document.getElementById("fecha");
const campoLocalidad = document.getElementById("localidad");
const botonBuscar = document.getElementById("boton-buscar");
const botonLimpiar = document.getElementById("boton-limpiar");

// Obtener las tarjetas originales
const eventos = document.querySelectorAll(
    ".seccion-eventos .tarjeta-evento"
);

// Mensaje cuando no hay resultados
const mensajeSinResultados = document.getElementById("sin-resultados");

// Normalizar textos para ignorar acentos y espacios
function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

// Función para buscar eventos
function buscarEventos() {

    const texto = normalizarTexto(campoBusqueda.value);
    const categoria = normalizarTexto(campoCategoria.value);
    const localidad = normalizarTexto(campoLocalidad.value);
    const fecha = campoFecha.value;

    let resultados = 0;

    eventos.forEach(function(evento) {

        const contenido = normalizarTexto(evento.textContent);

        const coincideTexto = contenido.includes(texto);
        const coincideCategoria =
            categoria === "" || contenido.includes(categoria);
        const coincideLocalidad = contenido.includes(localidad);
        const coincideFecha =
            fecha === "" || evento.dataset.fecha === fecha;

        if (
            coincideTexto &&
            coincideCategoria &&
            coincideLocalidad &&
            coincideFecha
        ) {
            evento.style.display = "block";
            resultados++;
        } else {
            evento.style.display = "none";
        }

    });

    mensajeSinResultados.style.display =
        resultados === 0 ? "block" : "none";
}

// Activar el buscador
botonBuscar.addEventListener("click", buscarEventos);

// Limpiar los filtros y mostrar todos los eventos
botonLimpiar.addEventListener("click", function() {

    campoBusqueda.value = "";
    campoCategoria.value = "";
    campoFecha.value = "";
    campoLocalidad.value = "";

    buscarEventos();

});

// Buscar al pulsar Enter
campoBusqueda.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        buscarEventos();
    }
});

campoLocalidad.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        buscarEventos();
    }
});

// Actualizar la búsqueda al cambiar categoría o fecha
campoCategoria.addEventListener("change", buscarEventos);
campoFecha.addEventListener("change", buscarEventos);


// =====================================
// SISTEMA DE FAVORITOS
// =====================================

// Recuperar favoritos guardados de forma segura
let favoritos = [];

try {

    favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    if (!Array.isArray(favoritos)) {
        favoritos = [];
    }

} catch (error) {
    favoritos = [];
}

// Evitar identificadores duplicados y valores incorrectos
favoritos = [...new Set(
    favoritos.filter(function(id) {
        return typeof id === "string";
    })
)];

// Obtener los botones originales
const botonesFavoritos = document.querySelectorAll(
    ".seccion-eventos .boton-favorito"
);

// Elementos de Mi lista
const contenedorFavoritos = document.getElementById("lista-favoritos");
const mensajeListaVacia = document.getElementById("lista-vacia");

// Guardar favoritos
function guardarFavoritos() {

    try {
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
    } catch (error) {
        console.error("No se pudieron guardar los favoritos:", error);
    }

}

// Actualizar los botones originales
function actualizarBotonesFavoritos() {

    botonesFavoritos.forEach(function(boton) {

        const id = boton.dataset.id;

        if (favoritos.includes(id)) {

            boton.textContent = "♥ Añadido a mi lista";
            boton.classList.add("favorito-activo");
            boton.setAttribute("aria-pressed", "true");

        } else {

            boton.textContent = "♡ Añadir a mi lista";
            boton.classList.remove("favorito-activo");
            boton.setAttribute("aria-pressed", "false");

        }

    });

}

// Mostrar todos los favoritos
function mostrarMiLista() {

    contenedorFavoritos.innerHTML = "";

    favoritos.forEach(function(id) {

        const botonOriginal = Array.from(botonesFavoritos).find(
            function(boton) {
                return boton.dataset.id === id;
            }
        );

        // Ignorar identificadores que no correspondan a ningún evento
        if (!botonOriginal) {
            return;
        }

        const tarjetaOriginal = botonOriginal.closest(".tarjeta-evento");
        const tarjetaClonada = tarjetaOriginal.cloneNode(true);

        // Mostrar siempre la tarjeta en Mi lista,
        // aunque el buscador haya ocultado la original
        tarjetaClonada.style.display = "block";

        const botonClonado = tarjetaClonada.querySelector(
            ".boton-favorito"
        );

        botonClonado.textContent = "♥ Quitar de mi lista";
        botonClonado.setAttribute("aria-pressed", "true");

        // Permitir quitar favoritos desde Mi lista
        botonClonado.addEventListener("click", function() {

            favoritos = favoritos.filter(function(favorito) {
                return favorito !== id;
            });

            guardarFavoritos();
            actualizarBotonesFavoritos();
            mostrarMiLista();

        });

        contenedorFavoritos.appendChild(tarjetaClonada);

    });

    // Mostrar u ocultar el mensaje de lista vacía
    mensajeListaVacia.style.display =
        contenedorFavoritos.children.length === 0 ? "block" : "none";

}

// Activar los botones originales
botonesFavoritos.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const id = boton.dataset.id;

        if (!id) {
            return;
        }

        if (favoritos.includes(id)) {

            favoritos = favoritos.filter(function(favorito) {
                return favorito !== id;
            });

        } else {

            favoritos.push(id);

        }

        guardarFavoritos();
        actualizarBotonesFavoritos();
        mostrarMiLista();

    });

});

// Inicializar favoritos
guardarFavoritos();
actualizarBotonesFavoritos();
mostrarMiLista();


// =====================================
// ACTUALIZAR FAVORITOS AL VOLVER A INICIO
// =====================================

window.addEventListener("pageshow", function() {

    // Recuperar los favoritos actualizados
    try {

        favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

        if (!Array.isArray(favoritos)) {
            favoritos = [];
        }

    } catch (error) {
        favoritos = [];
    }

    // Evitar identificadores duplicados y valores incorrectos
    favoritos = [...new Set(
        favoritos.filter(function(id) {
            return typeof id === "string";
        })
    )];

    // Guardar los datos ya normalizados
    guardarFavoritos();

    // Actualizar botones y lista
    actualizarBotonesFavoritos();
    mostrarMiLista();

});
