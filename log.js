// Function to toggle password visibility
function togglePasswordVisibility() {
    const passwordField = document.getElementById('password');
    const eyeIcon = document.getElementById('togglePassword');

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        eyeIcon.textContent = '🙈';  // Change to "hide" icon
    } else {
        passwordField.type = 'password';
        eyeIcon.textContent = '👁️';  // Change to "show" icon
    }
}

// Handle login logic (storing data in localStorage)
function handleLogin(event) {
    event.preventDefault();  // Prevent form from submitting to the server
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const loginMessage = document.getElementById('loginMessage');

    // Check if the username already exists in localStorage
    let storedUser = JSON.parse(localStorage.getItem(username));

    if (storedUser) {
        // Check if the entered password matches the stored password
        if (password === storedUser.password) {
            loginMessage.textContent = 'Login successful! Redirecting...';
            loginMessage.style.color = 'green';
            setTimeout(() => {
                window.location.href = 'http://127.0.0.1:5500/Timepass2.html';  // Redirect to the dashboard page
            }, 2000);
        } else {
            loginMessage.textContent = 'Incorrect password.';
            loginMessage.style.color = 'red';
        }
    } else {
        loginMessage.textContent = 'User does not exist.';
        loginMessage.style.color = 'red';
    }
}

// Register new user (this is handled separately in another page, see below)
function handleRegistration(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const registerMessage = document.getElementById('registerMessage');

    // Check if the username already exists
    if (localStorage.getItem(username)) {
        registerMessage.textContent = 'Username already taken!';
        registerMessage.style.color = 'red';
    } else {
        // Save the new user's data in localStorage
        const user = { username, password };
        localStorage.setItem(username, JSON.stringify(user));
        registerMessage.textContent = 'Registration successful! You can now log in.';
        registerMessage.style.color = 'green';
        setTimeout(() => {
            window.location.href = 'log.html';  // Redirect to login page
        }, 2000);
    }
}
