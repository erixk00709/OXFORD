document.addEventListener('DOMContentLoaded', () => {
    // Resaltar menú activo
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Formulario dinámico (solo en contactos.html)
    if (document.getElementById('contactForm')) {
        const form = document.getElementById('contactForm');
        const messageDiv = document.getElementById('formMessage');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (form.checkValidity()) {
                messageDiv.innerHTML = '<div class="alert alert-success">¡Mensaje enviado! (Simulado)</div>';
                form.reset();
            } else {
                messageDiv.innerHTML = '<div class="alert alert-danger">Por favor, completa todos los campos.</div>';
            }
        });
    }
});
