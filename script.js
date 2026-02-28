document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("registroForm");
    const mensajeGeneral = document.getElementById("mensajeGeneral");

    const nombreInput = document.getElementById("nombre");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    const mensajeNombre = document.getElementById("mensajeNombre");
    const mensajeEmail = document.getElementById("mensajeEmail");
    const mensajePassword = document.getElementById("mensajePassword");

    const usernameRegex = /^[a-zA-ZÁÉÍÓÚáéíóúñÑ\s]{3,30}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function limpiarMensajes() {
        mensajeNombre.textContent = "";
        mensajeEmail.textContent = "";
        mensajePassword.textContent = "";
        mensajeGeneral.textContent = "";
        mensajeGeneral.className = "";
    }

    function validarNombre() {
        let valor = nombreInput.value.trim().normalize("NFKC");
        valor = DOMPurify.sanitize(valor);

        if (!usernameRegex.test(valor)) {
            mensajeNombre.textContent = "Usuario inválido (3-30 letras).";
            mensajeNombre.className = "me";
            return false;
        }

        mensajeNombre.textContent = "Usuario válido ✓";
        mensajeNombre.className = "ms";
        return true;
    }

    function validarEmail() {
        let valor = emailInput.value.trim().normalize("NFKC");
        valor = DOMPurify.sanitize(valor);

        if (!emailRegex.test(valor)) {
            mensajeEmail.textContent = "Email inválido.";
            mensajeEmail.className = "me";
            return false;
        }

        mensajeEmail.textContent = "Email válido ✓";
        mensajeEmail.className = "ms";
        return true;
    }

    function validarPassword() {
        let valor = passwordInput.value.trim();

        if (valor.length < 6) {
            mensajePassword.textContent = "Mínimo 6 caracteres.";
            mensajePassword.className = "me";
            return false;
        }

        mensajePassword.textContent = "Contraseña válida ✓";
        mensajePassword.className = "ms";
        return true;
    }

    // Validación en tiempo real →
    nombreInput.addEventListener("input", validarNombre);
    emailInput.addEventListener("input", validarEmail);
    passwordInput.addEventListener("input", validarPassword);

    form.addEventListener("submit", (e) => {
    e.preventDefault();

    limpiarMensajes();

    const nombreValido = validarNombre();
    const emailValido = validarEmail();
    const passwordValido = validarPassword();

    if (!nombreValido || !emailValido || !passwordValido) {
        mensajeGeneral.textContent = "Corrija los errores antes de enviar. (╯°□°）╯︵ ┻━┻";
        mensajeGeneral.className = "error";
        return;
    }

    // Si todo está correcto →
    mensajeGeneral.textContent = "¡Usuario registrado! o(*^▽^*)┛";
    mensajeGeneral.className = "success";

    form.reset();

    // Limpiar mensajes individuales después de registrar →
    setTimeout(() => {
        limpiarMensajes();
    }, 3000);
});

});