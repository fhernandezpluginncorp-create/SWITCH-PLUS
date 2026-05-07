// Credenciales predefinidas (en producción usarías una base de datos)
const usuarios = {
    'Laura': 'Laura','Franklin': 'Franklin'

};

// Manejo del menú hamburguesa
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.getElementById('hamburger-btn');
    const overlay = document.getElementById('sidebar-overlay');
    
    sidebar.classList.toggle('active-mobile');
    hamburger.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Cerrar menú al hacer clic en overlay
function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const hamburger = document.getElementById('hamburger-btn');
    const overlay = document.getElementById('sidebar-overlay');
    
    sidebar.classList.remove('active-mobile');
    hamburger.classList.remove('active');
    overlay.classList.remove('active');
}

// Esperar a que el DOM cargue
document.addEventListener('DOMContentLoaded', function() {
    // Verificar si ya hay sesión iniciada
    if (window.location.pathname.includes('dashboard.html')) {
        verificarSesion();
    }
    
    // Manejar el formulario de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', manejarLogin);
    }

    const togglePasswordBtn = document.querySelector('.toggle-password');
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', function () {
            const passwordInput = document.getElementById('contrasena');
            if (!passwordInput) return;

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                this.textContent = '🙈';
                this.setAttribute('aria-label', 'Ocultar contraseña');
            } else {
                passwordInput.type = 'password';
                this.textContent = '👁️';
                this.setAttribute('aria-label', 'Mostrar contraseña');
            }
        });
    }

    aplicarConfiguracionLogin();
});

function manejarLogin(e) {
    e.preventDefault();
    
    const usuario = document.getElementById('usuario').value.trim();
    const contrasena = document.getElementById('contrasena').value.trim();
    const errorMessage = document.getElementById('errorMessage');
    
    // Validación de campos vacíos
    if (!usuario || !contrasena) {
        errorMessage.style.display = 'block';
        return;
    }
    
    // Esconder mensaje de error si todo es correcto
    errorMessage.style.display = 'none';
    
    // Verificar credenciales
    if (usuarios[usuario] && usuarios[usuario] === contrasena) {
        // Credenciales correctas - guardar sesión y redirigir
        localStorage.setItem('usuarioLogueado', usuario);
        localStorage.setItem('timestamp', new Date().getTime());
        window.location.href = 'dashboard.html';
    } else {
        // Credenciales incorrectas
        errorMessage.textContent = '⚠ Usuario o contraseña incorrectos';
        errorMessage.style.display = 'block';
        document.getElementById('contrasena').value = '';
    }
}

function verificarSesion() {
    const usuarioLogueado = localStorage.getItem('usuarioLogueado');
    
    if (!usuarioLogueado) {
        // No hay sesión, redirigir a login
        window.location.href = 'login.html';
    } else {
        // Hay sesión, mostrar información del usuario
        document.getElementById('nombreUsuario').textContent = usuarioLogueado;
        const nombreMobile = document.getElementById('nombreUsuarioMobile');
        if (nombreMobile) {
            nombreMobile.textContent = usuarioLogueado;
        }
    }
}

async function aplicarConfiguracionLogin() {
    const configPath = 'login-config.json';
    try {
        const response = await fetch(configPath, { cache: 'no-store' });
        if (!response.ok) {
            throw new Error('No se pudo cargar la configuración');
        }
        const config = await response.json();
        const gifPosition = config.gifPosition === 'left' ? 'left' : 'right';
        const loginContent = document.querySelector('.login-content');
        const loginGif = document.querySelector('.login-gif');
        const loginFormBlock = document.querySelector('.login-form-block');

        if (!loginContent || !loginGif || !loginFormBlock) {
            return;
        }

        if (gifPosition === 'left') {
            loginContent.insertBefore(loginGif, loginFormBlock);
        } else {
            loginContent.appendChild(loginGif);
        }
    } catch (error) {
        console.warn('No se pudo cargar la configuración de login:', error);
    }
}

function cerrarSesion() {
    // Limpiar sesión
    localStorage.removeItem('usuarioLogueado');
    localStorage.removeItem('timestamp');
    
    // Redirigir a login
    window.location.href = 'login.html';
}

// Event listeners para el menú hamburguesa
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', toggleSidebar);
    }
    
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeSidebar);
    }
});
