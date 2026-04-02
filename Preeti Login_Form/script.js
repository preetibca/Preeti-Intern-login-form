const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");

const userError = document.getElementById("userError");
const passError = document.getElementById("passError");

const togglePassword = document.getElementById("togglePassword");

/* Show/Hide Password */
togglePassword.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
});

/* Validation */
form.addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;
    // Email check
    if (username.value.trim() === "") {
        userError.textContent = "Email is required";
        valid = false;
    } else if (!username.value.includes("@")) {
        userError.textContent = "Enter valid email";
        valid = false;
    } else {
        userError.textContent = "";
    }
    // Password check
    if (password.value.trim() === "") {
        passError.textContent = "Password is required";
        valid = false;
    } else if (password.value.length < 6) {
        passError.textContent = "Min 6 characters required";
        valid = false;
    } else {
        passError.textContent = "";
    }
    // Success
    if (valid) {
        alert(" Login Successful!");
    }
});