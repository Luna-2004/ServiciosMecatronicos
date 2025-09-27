document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('registroProveedorForm');
    const mensajeExito = document.getElementById('mensajeExito');
    
    formulario.addEventListener('submit', function(evento) {
        evento.preventDefault();
        
        // Validar que todos los campos requeridos estén llenos
        const camposRequeridos = formulario.querySelectorAll('[required]');
        let formularioValido = true;
        
        camposRequeridos.forEach(campo => {
            if (!campo.value.trim()) {
                formularioValido = false;
                campo.style.borderColor = '#e74c3c';
            }
        });
        
        if (!formularioValido) {
            alert('Por favor, complete todos los campos requeridos.');
            return;
        }
        
        // Validar que la pregunta de seguridad esté seleccionada
        const preguntaSeguridad = formulario.querySelector('select[name="PreguntaSeguridad"]');
        if (preguntaSeguridad.value === "") {
            alert('Por favor, seleccione una pregunta de seguridad.');
            preguntaSeguridad.style.borderColor = '#e74c3c';
            return;
        }
        
        // Mostrar mensaje de éxito
        mostrarMensajeExito();
        
        // Opcional: Resetear el formulario después de 3 segundos
        setTimeout(() => {
            formulario.reset();
            mensajeExito.style.display = 'none';
        }, 3000);
    });
    
    function mostrarMensajeExito() {
        mensajeExito.style.display = 'block';
        
        // Scroll suave hacia el mensaje
        mensajeExito.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
    
    // Remover el estilo de error cuando el usuario empiece a escribir
    formulario.querySelectorAll('input, select, textarea').forEach(campo => {
        campo.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#e0e0e0';
            }
        });
    });
    
    // Validación específica para el select
    const selectSeguridad = formulario.querySelector('select[name="PreguntaSeguridad"]');
    selectSeguridad.addEventListener('change', function() {
        if (this.value !== "") {
            this.style.borderColor = '#e0e0e0';
        }
    });
});