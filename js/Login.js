// PASSWORD TOGGLE
function togglePassword() {
    const pass = document.getElementById("password");
    const eye = document.getElementById("eyeIcon");

    if (pass.type === "password") {
        pass.type = "text";
        eye.src = "icons/eye-open.png";
    } else {
        pass.type = "password";
        eye.src = "icons/eye-close.png";
    }
}

// CLEAR LOGIN ERRORS
function clearLoginErrors() {
    document.querySelectorAll("#loginForm .error").forEach(span => span.textContent = "");
    document.querySelectorAll("#loginForm input").forEach(inp => inp.classList.remove("invalid"));
}

// LOGIN VALIDATION
function validateLogin() {
    clearLoginErrors();
    let isValid = true;

    const username = document.getElementById("username");
    const password = document.getElementById("password");

    if (username.value.trim() === "") {
        document.getElementById("usernameError").textContent = "Please fill this field";
        username.classList.add("invalid");
        isValid = false;
    }

    if (password.value.trim() === "") {
        document.getElementById("passwordError").textContent = "Please fill this field";
        password.classList.add("invalid");
        isValid = false;
    }

    return isValid;
}

// DARK MODE
function toggleDark() {
    document.body.classList.toggle("dark");
}
