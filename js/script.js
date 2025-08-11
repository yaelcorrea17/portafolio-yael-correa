// ====== Scroll suave ======
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', function (e) {
        e.preventDefault();
        const destino = document.querySelector(this.getAttribute('href'));
        if (destino) {
            window.scrollTo({
                top: destino.offsetTop - 60,
                behavior: 'smooth'
            });
        }
    });
});

// ====== Animación al aparecer ======
const secciones = document.querySelectorAll('.seccion');

const opcionesObservador = {
    threshold: 0.2
};

const observador = new IntersectionObserver((entradas, observador) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
        }
    });
}, opcionesObservador);

secciones.forEach(seccion => {
    seccion.classList.add('oculta');
    observador.observe(seccion);
});
