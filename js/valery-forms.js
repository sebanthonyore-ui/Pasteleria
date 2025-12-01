/* ========================================
   JAVASCRIPT DE VALERY RAMOS CABELLO
   Validación del formulario de contacto
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // VALIDACIÓN DEL FORMULARIO DE CONTACTO
    // ========================================
    
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores de los campos
            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const asunto = document.getElementById('asunto').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            
            // Validación de nombre
            if (nombre === '') {
                alert('⚠️ Por favor ingresa tu nombre completo');
                document.getElementById('nombre').focus();
                return;
            }
            
            if (nombre.length < 3) {
                alert('⚠️ El nombre debe tener al menos 3 caracteres');
                document.getElementById('nombre').focus();
                return;
            }
            
            // Validación de correo
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (correo === '') {
                alert('⚠️ Por favor ingresa tu correo electrónico');
                document.getElementById('correo').focus();
                return;
            }
            
            if (!emailRegex.test(correo)) {
                alert('⚠️ Por favor ingresa un correo electrónico válido\nEjemplo: nombre@ejemplo.com');
                document.getElementById('correo').focus();
                return;
            }
            
            // Validación de teléfono (opcional pero si se llena debe ser válido)
            if (telefono !== '') {
                const telefonoRegex = /^[0-9]{9}$/;
                if (!telefonoRegex.test(telefono)) {
                    alert('⚠️ El teléfono debe contener 9 dígitos\nEjemplo: 966856213');
                    document.getElementById('telefono').focus();
                    return;
                }
            }
            
            // Validación de mensaje
            if (mensaje === '') {
                alert('⚠️ Por favor ingresa tu mensaje');
                document.getElementById('mensaje').focus();
                return;
            }
            
            if (mensaje.length < 10) {
                alert('⚠️ El mensaje debe tener al menos 10 caracteres');
                document.getElementById('mensaje').focus();
                return;
            }
            
            // Si todas las validaciones pasan
            const confirmacion = confirm(
                `📩 ¿Confirmas el envío de tu mensaje?\n\n` +
                `Nombre: ${nombre}\n` +
                `Correo: ${correo}\n` +
                `Teléfono: ${telefono || 'No proporcionado'}\n` +
                `Asunto: ${asunto || 'Sin asunto'}\n\n` +
                `¿Deseas enviar este mensaje?`
            );
            
            if (confirmacion) {
                // Simulación de envío exitoso
                alert(
                    `✅ ¡Mensaje enviado con éxito!\n\n` +
                    `Gracias por contactarnos, ${nombre}.\n` +
                    `Te responderemos pronto a: ${correo}\n\n` +
                    `📞 También puedes llamarnos al: 966 856 213`
                );
                
                // Limpiar formulario
                contactForm.reset();
                
                // Efecto visual de confirmación
                const formBox = document.querySelector('.form-box');
                if (formBox) {
                    formBox.style.border = '2px solid #4CAF50';
                    setTimeout(() => {
                        formBox.style.border = '1px solid #efdbc5';
                    }, 2000);
                }
            }
        });
        
        // ========================================
        // VALIDACIÓN EN TIEMPO REAL
        // ========================================
        
        // Validar correo mientras escribe
        const correoInput = document.getElementById('correo');
        if (correoInput) {
            correoInput.addEventListener('blur', function() {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (this.value.trim() !== '' && !emailRegex.test(this.value)) {
                    this.style.borderColor = '#e74c3c';
                } else {
                    this.style.borderColor = '#e6c8a8';
                }
            });
        }
        
        // Validar teléfono mientras escribe
        const telefonoInput = document.getElementById('telefono');
        if (telefonoInput) {
            // Solo permitir números
            telefonoInput.addEventListener('input', function() {
                this.value = this.value.replace(/[^0-9]/g, '');
            });
            
            telefonoInput.addEventListener('blur', function() {
                if (this.value.trim() !== '' && this.value.length !== 9) {
                    this.style.borderColor = '#e74c3c';
                } else {
                    this.style.borderColor = '#e6c8a8';
                }
            });
        }
        
        console.log('✅ Validación de formulario cargada correctamente');
    }
    
    // ========================================
    // ANIMACIÓN DE ZOOM EN IMAGEN DE EQUIPO
    // ========================================
    
    const imagenEquipo = document.getElementById('imgEquipo');
    if (imagenEquipo) {
        imagenEquipo.addEventListener('click', function() {
            this.classList.add('zoom');
            setTimeout(() => {
                this.classList.remove('zoom');
            }, 400);
        });
    }
    
});

/* ========================================
   FIN DEL ARCHIVO JAVASCRIPT
   ======================================== */