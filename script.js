
// ==============================
// MENÚ RESPONSIVE
// ==============================

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("active");

    menuToggle.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );

});


// Cerrar el menú al seleccionar una sección

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Abrir menú");

    });

});


// ==============================
// ANIMACIONES AL HACER SCROLL
// ==============================

const elementsToReveal = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            // Deja de observar el elemento.
            // Así la animación ocurre una sola vez.

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});

elementsToReveal.forEach(element => {

    observer.observe(element);

});


// ==============================
// FORMULARIO DE CONTACTO
// ==============================

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();

    const telefono = document.getElementById("telefono").value.trim();

    const servicio = document.getElementById("servicio").value;

    const mensaje = document.getElementById("mensaje").value.trim();


    // Validación básica

    if (!nombre || !telefono || !servicio || !mensaje) {

        alert("Por favor, completá todos los campos.");

        return;

    }


    // Número de WhatsApp de Construcciones Maragato.
    // Reemplazar por el número real, con código de país,
    // sin espacios, signos + ni guiones.

    const numeroWhatsApp = "549XXXXXXXXXX";


    // Crear mensaje

    const texto =

        "Hola, soy " + nombre + "." +

        "\nMi teléfono: " + telefono +

        "\nServicio solicitado: " + servicio +

        "\nConsulta: " + mensaje;


    // Codificar mensaje para URL

    const mensajeCodificado = encodeURIComponent(texto);


    // Abrir WhatsApp

    const url = "https://wa.me/" + numeroWhatsApp +
        "?text=" + mensajeCodificado;

    window.open(url, "_blank", "noopener,noreferrer");

});


// ==============================
// AÑO AUTOMÁTICO DEL FOOTER
// ==============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==============================
// VIDEO DE FONDO
// ==============================

// Algunos navegadores pueden impedir la reproducción
// automática. Si ocurre, se mantiene la imagen poster.

const heroVideo = document.querySelector(".hero-video");

if (heroVideo) {

    const playVideo = heroVideo.play();

    if (playVideo !== undefined) {

        playVideo.catch(() => {

            heroVideo.pause();

        });

    }

}
