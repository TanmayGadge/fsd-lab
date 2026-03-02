document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    document.querySelectorAll('.error-msg').forEach(el => el.innerText = '');

    let isValid = true;

    const name = document.getElementById('username').value.trim();
    if (name.length < 3) {
        document.getElementById('nameError').innerText = "Name must be at least 3 characters.";
        isValid = false;
    }

    const email = document.getElementById('email').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById('emailError').innerText = "Please enter a valid email address.";
        isValid = false;
    }

    const password = document.getElementById('password').value;
    if (password.length < 8) {
        document.getElementById('passError').innerText = "Password must be at least 8 characters.";
        isValid = false;
    }

    
    if (isValid) {
        alert("Form submitted successfully!");
        this.reset();
    }
});