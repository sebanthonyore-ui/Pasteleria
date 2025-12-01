/* ========================================
   PROYECTO FINAL - DISEÑO Y DESARROLLO WEB
   Archivo: script.js - Bakery & Patisserie
   ======================================== */

// ========================================
// SISTEMA DE NAVEGACIÓN ENTRE PÁGINAS
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Obtener todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    // Función para cambiar de página
    function changePage(pageId) {
        // Ocultar todas las páginas
        pages.forEach(page => {
            page.classList.remove('active');
        });
        
        // Mostrar la página seleccionada
        const selectedPage = document.getElementById(pageId);
        if (selectedPage) {
            selectedPage.classList.add('active');
        }
        
        // Actualizar enlaces activos
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Marcar el enlace actual como activo
        const activeLink = document.querySelector(`[data-page="${pageId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // Scroll al inicio de la página
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Cerrar menú móvil si está abierto
        navMenu.classList.remove('active');
    }
    
    // Agregar evento click a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            changePage(pageId);
        });
    });
    
    // ========================================
    // MENÚ MÓVIL (HAMBURGUESA)
    // ========================================
    
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Cerrar menú al hacer click en un enlace (móvil)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // ========================================
    // BOTÓN "PEDIR AQUÍ"
    // ========================================
    
    const btnPedir = document.querySelector('.btn-pedir');
    
    btnPedir.addEventListener('click', function() {
        alert('¡Pronto podrás hacer tus pedidos online! 🍰\n\nPor ahora contáctanos al WhatsApp: 968 858 213');
    });
    
    // ========================================
    // FORMULARIO NEWSLETTER
    // ========================================
    
    const newsletterForm = document.querySelector('.newsletter-form');
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterButton = document.querySelector('.newsletter-button');
    
    if (newsletterButton) {
        newsletterButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = newsletterInput.value.trim();
            
            // Validación básica de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email === '') {
                alert('Por favor, ingresa tu correo electrónico');
                newsletterInput.focus();
                return;
            }
            
            if (!emailRegex.test(email)) {
                alert('Por favor, ingresa un correo electrónico válido');
                newsletterInput.focus();
                return;
            }
            
            // Simulación de suscripción exitosa
            alert(`¡Gracias por suscribirte! 🎉\n\nEnviaremos nuestras novedades a: ${email}`);
            newsletterInput.value = '';
        });
    }
    
    // ========================================
    // ANIMACIÓN AL HACER SCROLL
    // ========================================
    
    // Navbar con sombra al hacer scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // ========================================
    // ANIMACIONES DE ENTRADA
    // ========================================
    
    // Observador de intersección para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Aplicar animación a elementos
    const animatedElements = document.querySelectorAll('.producto-card, .historia-section, .why-us-section');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // ========================================
    // BOTONES DE ACCIÓN
    // ========================================
    
    // Botón "Lo más dulce de nuestra vitrina"
    const btnVitrina = document.querySelector('.btn-primary');
    if (btnVitrina) {
        btnVitrina.addEventListener('click', function() {
            // Scroll a la sección de especialidades
            const especialidadesSection = document.querySelector('.especialidades-section');
            if (especialidadesSection) {
                especialidadesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Botón "El secreto de nuestros postres"
    const btnSecreto = document.querySelector('.btn-secondary');
    if (btnSecreto) {
        btnSecreto.addEventListener('click', function() {
            // Scroll a la sección de historia
            const historiaSection = document.querySelector('.historia-section');
            if (historiaSection) {
                historiaSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Botón "Ver todos los productos"
    const btnVerProductos = document.querySelector('.btn-white');
    if (btnVerProductos) {
        btnVerProductos.addEventListener('click', function() {
            changePage('postres');
        });
    }
    
    // Botones "Hacer pedido aquí" y "Más postres"
    const btnPedidoWhy = document.querySelector('.btn-pink');
    const btnMasPostres = document.querySelector('.btn-outline');
    
    if (btnPedidoWhy) {
        btnPedidoWhy.addEventListener('click', function() {
            alert('¡Realiza tu pedido! 🍰\n\nContáctanos al WhatsApp: 968 858 213');
        });
    }
    
    if (btnMasPostres) {
        btnMasPostres.addEventListener('click', function() {
            changePage('postres');
        });
    }
    
    // ========================================
    // EFECTO HOVER EN PRODUCTOS
    // ========================================
    
    const productoCards = document.querySelectorAll('.producto-card');
    
    productoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // ========================================
    // REDES SOCIALES
    // ========================================
    
    const socialLinks = document.querySelectorAll('.social-icons a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const icon = this.querySelector('i').classList;
            
            if (icon.contains('fa-facebook-f')) {
                alert('Síguenos en Facebook: @BakeryPatisserie');
            } else if (icon.contains('fa-instagram')) {
                alert('Síguenos en Instagram: @BakeryPatisserie');
            } else if (icon.contains('fa-youtube')) {
                alert('Suscríbete a nuestro canal de YouTube');
            } else if (icon.contains('fa-linkedin-in')) {
                alert('Conéctate con nosotros en LinkedIn');
            }
        });
    });
    
    // ========================================
    // MENSAJE DE BIENVENIDA (OPCIONAL)
    // ========================================
    
    // Mostrar mensaje de bienvenida solo la primera vez
    const hasVisited = sessionStorage.getItem('hasVisited');
    
    if (!hasVisited) {
        setTimeout(function() {
            console.log('🍰 Bienvenido a Bakery & Patisserie');
            console.log('✨ Descubre nuestros postres artesanales');
            sessionStorage.setItem('hasVisited', 'true');
        }, 1000);
    }
    
    // ========================================
    // PREVENCIÓN DE ERRORES
    // ========================================
    
    // Prevenir envío de formularios vacíos
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
        });
    });
    
});

// ========================================
// FIN DEL ARCHIVO JAVASCRIPT
// ========================================