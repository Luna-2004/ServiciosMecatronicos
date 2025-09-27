// Función para mostrar/ocultar contraseña
function togglePasswordVisibility() {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            // Cambiar el tipo de input
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Cambiar la clase para el estilo visual
            this.classList.toggle('active');
            
            // Cambiar el ícono del ojo
            const eyeIcon = this.querySelector('.eye-icon');
            if (type === 'text') {
                // Ícono de ojo cerrado
                eyeIcon.innerHTML = '<path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/>';
            } else {
                // Ícono de ojo abierto (original)
                eyeIcon.innerHTML = '<path d="M12 9a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3m0 8a5 5 0 0 1-5-5a5 5 0 0 1 5-5a5 5 0 0 1 5 5a5 5 0 0 1-5 5m0-12.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5z"/>';
            }
        });
    }
}

// Validación del formulario
function setupFormValidation() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            const usuario = document.querySelector('input[name="Usuario"]').value;
            const pregunta = document.querySelector('select[name="PreguntaSeguridad"]').value;
            const respuesta = document.querySelector('input[name="RespuestaSeguridad"]').value;
            const password = document.getElementById('password').value;
            
            if (!usuario || !pregunta || !respuesta || !password) {
                e.preventDefault();
                alert('Por favor, complete todos los campos.');
                return false;
            }
            
            // Aquí puedes agregar más validaciones según sea necesario
            return true;
        });
    }
}

// Función principal que se ejecuta cuando el DOM está listo
function init() {
    console.log('JavaScript cargado correctamente');
    togglePasswordVisibility();
    setupFormValidation();
}

// Esperar a que el DOM esté completamente cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}




document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('registroForm');
    const mensajeExito = document.getElementById('mensajeExito');
    
    formulario.addEventListener('submit', function(evento) {
        evento.preventDefault(); // Prevenir el envío real del formulario
        
        // Validar que las contraseñas coincidan
        const password1 = formulario.querySelector('input[name="Password1"]').value;
        const password2 = formulario.querySelector('input[name="Password2"]').value;
        
        if (password1 !== password2) {
            alert('Las contraseñas no coinciden. Por favor, verifique.');
            return;
        }
        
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
        
        // Mostrar mensaje de éxito
        mostrarMensajeExito();
        
        // Opcional: Resetear el formulario después de 2 segundos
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
    formulario.querySelectorAll('input, select').forEach(campo => {
        campo.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#e0e0e0';
            }
        });
    });
});