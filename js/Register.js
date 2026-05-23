let selectedAvatar = "";

/* ========================= */
/* Avatar Selection */
/* ========================= */
function selectAvatar(img) {
    document.querySelectorAll(".avatars img").forEach(a => {
        a.classList.remove("selected");
    });

    img.classList.add("selected");
    selectedAvatar = img.src;

    // Store avatar in hidden input
    document.getElementById("avatarInput").value = selectedAvatar;
}

/* ========================= */
/* Helper Functions */
/* ========================= */
function markInvalid(input, message) {
    input.value = "";
    input.placeholder = message;
    input.style.border = "2px solid red";
    input.style.color = "red";
}

function clearField(input, originalPlaceholder) {
    input.style.border = "1px solid #ccc";
    input.style.color = "#000";
    input.placeholder = originalPlaceholder;
}

/* ========================= */
/* Register Validation */
/* ========================= */
function validateRegister() {
    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const dob = document.getElementById("dob");
    const phone = document.getElementById("phone");
    const cnic = document.getElementById("cnic");

    // Reset styles
    document.querySelectorAll("input").forEach(inp => {
        inp.style.border = "1px solid #ccc";
        inp.style.color = "#000";
    });

    /* Name */
    if (name.value.trim().length < 3) {
        markInvalid(name, "Enter valid name (min 3 letters)");
        isValid = false;
    }

    /* Email */
    if (!/^[a-zA-Z0-9_]+@gmail\.com$/.test(email.value.trim())) {
        markInvalid(email, "Enter valid Gmail address");
        isValid = false;
    }

    /* Password */
    if (!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/.test(password.value)) {
        markInvalid(password, "Min 8 chars + number + special char");
        isValid = false;
    }

    /* Confirm Password */
    if (password.value !== confirmPassword.value || confirmPassword.value === "") {
        markInvalid(confirmPassword, "Passwords do not match");
        isValid = false;
    }

    /* Date of Birth */
    if (dob.value === "") {
        dob.style.border = "2px solid red";
        isValid = false;
    }

    /* Phone */
    if (!/^\d{11}$/.test(phone.value.trim())) {
        markInvalid(phone, "Phone must be 11 digits");
        isValid = false;
    }

    /* CNIC */
    if (!/^\d{13}$/.test(cnic.value.trim())) {
        markInvalid(cnic, "CNIC must be 13 digits");
        isValid = false;
    }

    /* Avatar */
    if (selectedAvatar === "") {
        alert("⚠ Please select an avatar");
        isValid = false;
    }

    return isValid; // submit only if valid
}
