// ========================================
// JAVASCRIPT POSTRES - MARIAJOSE RODRÍGUEZ
// ========================================

const productosData = {
    'tortas': {
        titulo: 'Tortas Gourmet',
        descripcion: 'Deliciosas tortas elaboradas con ingredientes premium y diseños exclusivos para ocasiones especiales.',
        imagen: 'imagenes/postres/tortas gourmet.jpg',
        caracteristicas: [
            'Ingredientes premium',
            'Decoración personalizada',
            'Ideal para eventos especiales',
            'Disponible en varios sabores'
        ]
    },
    'pasteles': {
        titulo: 'Pasteles Personalizados',
        descripcion: 'Creamos el pastel de tus sueños adaptado a tu estilo y preferencias únicas.',
        imagen: 'imagenes/postres/pasteles personalizados.jpg',
        caracteristicas: [
            'Diseños únicos y creativos',
            'Sabores variados',
            'Perfectos para cumpleaños y bodas',
            'Hechos con ingredientes frescos'
        ]
    },
    'postres-finos': {
        titulo: 'Postres Finos',
        descripcion: 'Delicados postres elaborados con ingredientes selectos para paladares exigentes.',
        imagen: 'imagenes/postres/postres finos.jpg',
        caracteristicas: [
            'Presentación elegante',
            'Sabor refinado',
            'Perfecto para eventos especiales',
            'Variedad de sabores y texturas'
        ]
    },
    'basica': {
        titulo: 'Repostería Clásica',
        descripcion: 'Postres tradicionales con recetas clásicas que nunca pasan de moda.',
        imagen: 'imagenes/postres/reposteria clasica.jpg',
        caracteristicas: [
            'Recetas familiares',
            'Sabor auténtico',
            'Variedad de postres clásicos',
            'Perfectos para cualquier ocasión'
        ]
    },
    'sin-azucar': {
        titulo: 'Productos sin Azúcar',
        descripcion: 'Postres y productos elaborados sin azúcar, para quienes buscan opciones saludables sin sacrificar sabor.',
        imagen: 'imagenes/postres/productos sin azucar.jpg',
        caracteristicas: [
            'Bajo en calorías',
            'Ingredientes naturales',
            'Apto para diabéticos',
            'Sabor delicioso y auténtico'
        ]
    },
    'catering': {
        titulo: 'Catering y Eventos',
        descripcion: 'Servicio de catering especializado para eventos, ofreciendo una variedad de postres y bocadillos.',
        imagen: 'imagenes/postres/catering.jpg',
        caracteristicas: [
            'Variedad de postres y bocadillos',
            'Personalización según evento',
            'Servicio profesional y puntual',
            'Ideal para bodas, fiestas y eventos corporativos'
        ]
    }
};

// ========================================
// FUNCIÓN: Mostrar detalles de producto
// ========================================
function mostrarDetalles(categoria) {
    const modal = document.getElementById('modal-detalles');
    const contenido = document.getElementById('contenido-detalle');
    const data = productosData[categoria];
    
    if (!data) return;
    
    let html = `
        <h2>${data.titulo}</h2>
        <p style="text-align: center; font-size: 1.1em; color: #666; margin-bottom: 30px;">
            ${data.descripcion}
        </p>
        
        <div class="productos-lista">
            <div class="producto-item">
                <img src="${data.imagen}" alt="${data.titulo}" 
                     onerror="this.src='imagenes/placeholder.jpg'">
                <h4>${data.titulo}</h4>
                
                <div class="info-extra">
                    <h3>Características:</h3>
                    <ul>
                        ${data.caracteristicas.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                
                <button class="btn-ver-detalles" onclick="agregarPedido('${data.titulo}')">
                    Solicitar información
                </button>
            </div>
        </div>
    `;
    
    contenido.innerHTML = html;
    modal.classList.remove('oculto');
    document.body.style.overflow = 'hidden';
}

// ========================================
// FUNCIÓN: Cerrar modal
// ========================================
function cerrarDetalles() {
    const modal = document.getElementById('modal-detalles');
    if (modal) {
        modal.classList.add('oculto');
        document.body.style.overflow = 'auto';
    }
}

// ========================================
// FUNCIÓN: Agregar al pedido
// ========================================
function agregarPedido(nombreProducto) {
    const confirmacion = confirm(`¿Deseas solicitar información sobre ${nombreProducto}?\n\nTe redirigiremos a la página de contacto.`);
    
    if (confirmacion) {
        cerrarDetalles();
        
        const linkContacto = document.querySelector('[data-page="contacto"]');
        if (linkContacto) {
            linkContacto.click();
            
            setTimeout(() => {
                const formulario = document.getElementById('contact-form');
                if (formulario) {
                    formulario.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    const asuntoInput = document.getElementById('asunto');
                    if (asuntoInput) {
                        asuntoInput.value = `Consulta sobre: ${nombreProducto}`;
                    }
                }
            }, 300);
        }
    }
}

// ========================================
// EVENTOS: Click fuera del modal y ESC
// ========================================
document.addEventListener('click', function(e) {
    const modal = document.getElementById('modal-detalles');
    if (e.target === modal) {
        cerrarDetalles();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        cerrarDetalles();
    }
});

// ========================================
// ANIMACIÓN DE ENTRADA DE CATEGORÍAS
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const categorias = document.querySelectorAll('.categoria-card');
    
    categorias.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });
});

console.log('✅ Postres JS cargado correctamente');