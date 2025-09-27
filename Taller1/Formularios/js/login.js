document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    // Función para mostrar/ocultar contraseña
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.classList.toggle('active');
    });
    
    // Función para manejar el envío del formulario
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Validar campos requeridos
        const usuario = loginForm.Usuario.value.trim();
        const pregunta = loginForm.PreguntaSeguridad.value;
        const respuesta = loginForm.RespuestaSeguridad.value.trim();
        const password = loginForm.Password.value.trim();
        const tipoUsuario = loginForm.tipoUsuario.value;
        
        if (!usuario || !pregunta || !respuesta || !password) {
            alert('Por favor, complete todos los campos requeridos.');
            return;
        }
        
        // Mostrar alerta de bienvenida y redireccionar
        mostrarAlertaYBienvenida(tipoUsuario, usuario);
    });
    
    function mostrarAlertaYBienvenida(tipoUsuario, usuario) {
        let mensaje = '';
        let destino = '';
        
        if (tipoUsuario === 'proveedor') {
            mensaje = `¡Bienvenido Proveedor ${usuario}!`;
            destino = 'proveedores.html';
        } else {
            mensaje = `¡Bienvenido Cliente ${usuario}!`;
            destino = 'productos.html';
        }
        
        // Mostrar alerta de bienvenida
        alert(mensaje);
        
        // Redireccionar después de 1 segundo
        setTimeout(() => {
            window.location.href = destino;
        }, 1000);
        
        // Opcional: Mostrar mensaje en la página antes de redireccionar
        mostrarMensajeTemporal(mensaje);
    }
    
    function mostrarMensajeTemporal(mensaje) {
        // Crear elemento para mensaje temporal
        const mensajeDiv = document.createElement('div');
        mensajeDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #27ae60 0%, #2ecc71 100%);
            color: white;
            padding: 15px 30px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 18px;
            z-index: 1000;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            animation: slideDown 0.5s ease;
        `;
        mensajeDiv.textContent = mensaje;
        
        // Añadir estilos de animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideDown {
                from { top: -100px; opacity: 0; }
                to { top: 20px; opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(mensajeDiv);
        
        // Remover mensaje después de 3 segundos
        setTimeout(() => {
            mensajeDiv.remove();
            style.remove();
        }, 3000);
    }
    
    // Validación en tiempo real
    const campos = loginForm.querySelectorAll('input, select');
    campos.forEach(campo => {
        campo.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#e0e0e0';
            }
        });
    });
});