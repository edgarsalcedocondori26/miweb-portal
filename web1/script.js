// Scroll suave para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Botón de Descargar CV
const btnInicio = document.getElementById('btn-inicio');
if (btnInicio) {
    btnInicio.addEventListener('click', function() {
        // Aquí puedes agregar la lógica para descargar el CV
        console.log('Descargando CV...');
        // alert('El CV se descargaría aquí. Agrega tu archivo PDF.');
        
        const proyectos = document.getElementById('proyectos');
        proyectos.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

// Manejar el formulario de contacto
const formContacto = document.getElementById('form-contacto');
const mensajeConfirmacion = document.getElementById('mensaje-confirmacion');

if (formContacto) {
    formContacto.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener los valores del formulario
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const asunto = document.getElementById('asunto').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        
        // Validar que los campos no estén vacíos
        if (!nombre || !email || !asunto || !mensaje) {
            mostrarMensaje('Por favor completa todos los campos', 'error');
            return;
        }
        
        // Validar el formato del email
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            mostrarMensaje('Por favor ingresa un email válido', 'error');
            return;
        }
        
        // Validar que el mensaje tenga al menos 10 caracteres
        if (mensaje.length < 10) {
            mostrarMensaje('El mensaje debe tener al menos 10 caracteres', 'error');
            return;
        }
        
        // Aquí normalmente enviarías los datos a un servidor
        console.log('Datos del formulario:', {
            nombre: nombre,
            email: email,
            asunto: asunto,
            mensaje: mensaje,
            fecha: new Date().toLocaleString('es-ES')
        });
        
        // Mostrar mensaje de éxito
        mostrarMensaje(`¡Gracias ${nombre}! He recibido tu mensaje. Te contactaré pronto.`, 'exito');
        
        // Limpiar el formulario
        formContacto.reset();
        
        // Limpiar el mensaje después de 5 segundos
        setTimeout(() => {
            mensajeConfirmacion.textContent = '';
            mensajeConfirmacion.className = 'mensaje-confirmacion';
        }, 5000);
    });
}

// Función para mostrar mensajes
function mostrarMensaje(texto, tipo) {
    mensajeConfirmacion.textContent = texto;
    mensajeConfirmacion.className = `mensaje-confirmacion ${tipo}`;
    
    // Auto-scroll al mensaje
    mensajeConfirmacion.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
}

// Agregar efecto de scroll a la navbar
const navbar = document.querySelector('header');
let lastScrollTop = 0;

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScrollTop = scrollTop;
});

// Mostrar animaciones cuando se carga la página
window.addEventListener('load', function() {
    console.log('¡Página de marca personal cargada correctamente!');
    
    // Animar tarjetas de habilidades al desplazarse
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observar tarjetas de habilidades y proyectos
    document.querySelectorAll('.habilidad-card, .proyecto-card, .dato').forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
});

// Detectar navegador
function detectarNavegador() {
    const userAgent = navigator.userAgent;
    let navegador = 'Desconocido';
    
    if (userAgent.indexOf('Firefox') > -1) navegador = 'Firefox';
    else if (userAgent.indexOf('Chrome') > -1) navegador = 'Chrome';
    else if (userAgent.indexOf('Safari') > -1) navegador = 'Safari';
    else if (userAgent.indexOf('Edge') > -1) navegador = 'Edge';
    
    console.log('Navegador detectado:', navegador);
    return navegador;
}

detectarNavegador();

// Evento para cambiar el color del botón al hacer hover
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#f0f0f0';
    });
    
    ctaButton.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#fff';
    });
}

// Hacer clickeable las tarjetas de proyectos
document.querySelectorAll('.proyecto-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', function() {
        console.log('Proyecto seleccionado:', this.querySelector('h3').textContent);
        // Aquí puedes agregar lógica para abrir detalles del proyecto
    });
});

// Navegar suavemente a la sección de contacto cuando se hace scroll
const contactoBtn = document.querySelector('.cta-button');
if (contactoBtn && contactoBtn.textContent.includes('Descargar')) {
    contactoBtn.addEventListener('click', function(e) {
        const proyectos = document.getElementById('proyectos');
        if (proyectos) {
            proyectos.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
}

