/* ========================================
   JAVASCRIPT DE BRITANNY RUIZ
   Páginas: NUESTRA HISTORIA y GALERÍA
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // ========================================
    // ANIMACIÓN FADE IN DE LA PÁGINA
    // ========================================
    document.body.style.opacity = "1";
    document.body.style.transition = "opacity 0.5s ease";
    
    // ========================================
    // GALERÍA: Animación de entrada escalonada
    // ========================================
    const productos = document.querySelectorAll(".producto");

    if (productos.length > 0) {
        productos.forEach((card, index) => {
            // Inicializar con opacidad 0
            card.style.opacity = "0";
            card.style.transform = "translateY(20px)";
            card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            
            // Animar con efecto escalonado
            setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }, 100 * index);
        });
    }

    // ========================================
    // BOTÓN "Me gustaría saber más" (CORREGIDO)
    // ========================================
    const botonMas = document.querySelector(".btn-mas");
    if (botonMas) {
        botonMas.addEventListener("click", (e) => {
            e.preventDefault();
            
            const confirmacion = confirm("¿Deseas contactarnos para más información sobre nuestros productos?");
            
            if (confirmacion) {
                // ✅ CORRECCIÓN: Usar el sistema de navegación de página única
                const linkContacto = document.querySelector('[data-page="contacto"]');
                if (linkContacto) {
                    linkContacto.click();
                    
                    // Hacer scroll al formulario después de cambiar de página
                    setTimeout(() => {
                        const formulario = document.getElementById('contact-form');
                        if (formulario) {
                            formulario.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            
                            // Opcional: Rellenar el asunto automáticamente
                            const asuntoInput = document.getElementById('asunto');
                            if (asuntoInput) {
                                asuntoInput.value = 'Consulta sobre productos de la galería';
                            }
                        }
                    }, 300);
                } else {
                    // Si por alguna razón no encuentra el enlace, mostrar mensaje
                    alert('Por favor, ve a la sección CONTACTO en el menú superior para escribirnos.');
                }
            }
        });
    }
    
    // ========================================
    // HISTORIA: Animación al hacer scroll
    // ========================================
    const elementos = document.querySelectorAll(".caja, .imagen-caja, .momento-card, .historia, .tiempo_equipo");

    function mostrarElemento() {
        elementos.forEach(el => {
            const top = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (top < windowHeight - 100) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    }

    // Inicializar elementos con opacidad 0
    elementos.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    // Ejecutar al hacer scroll
    window.addEventListener("scroll", mostrarElemento);
    
    // Ejecutar al cargar la página
    mostrarElemento();

    // ========================================
    // HOVER EN PRODUCTOS DE GALERÍA
    // ========================================
    const productosGaleria = document.querySelectorAll(".producto");
    
    productosGaleria.forEach(producto => {
        producto.addEventListener("mouseenter", function() {
            this.style.transform = "translateY(-10px) scale(1.02)";
            this.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
        });
        
        producto.addEventListener("mouseleave", function() {
            this.style.transform = "translateY(0) scale(1)";
            this.style.boxShadow = "";
        });
    });

    // ========================================
    // ANIMACIÓN DE LÍNEA DE TIEMPO
    // ========================================
    const momentos = document.querySelectorAll(".momento-card");
    
    function animarLineTiempo() {
        momentos.forEach((momento, index) => {
            const top = momento.getBoundingClientRect().top;
            
            if (top < window.innerHeight - 50) {
                setTimeout(() => {
                    momento.style.opacity = "1";
                    momento.style.transform = "translateX(0)";
                }, 100 * index);
            }
        });
    }

    // Inicializar momentos
    momentos.forEach((momento, index) => {
        momento.style.opacity = "0";
        momento.style.transform = index % 2 === 0 ? "translateX(-50px)" : "translateX(50px)";
        momento.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    window.addEventListener("scroll", animarLineTiempo);
    animarLineTiempo();

    console.log('✅ Britanny Galería JS cargado correctamente');

});

/* ========================================
   FIN DEL ARCHIVO JAVASCRIPT
   ======================================== */