
function validateForm() {
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;

    const emailErr = document.getElementById("email-error");
    const passErr = document.getElementById("password-error");

    emailErr.textContent = "";
    passErr.textContent = "";

    let isValid = true;



    if (email === "" || !email.includes("@") || !email.includes(".")) {
        emailErr.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (pass === "" || pass.length < 6) {
        passErr.textContent = "Please enter a password with at least 6 characters.";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
        return true;
    }
    else {
        return false;
    }
}

function resetErrors() {
    document.getElementById("email-error").textContent = "";
    document.getElementById("password-error").textContent = "";

}
