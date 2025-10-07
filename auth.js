// Function to sanitize input (basic client-side protection)
function sanitizeInput(input) {
    const temp = document.createElement('div');
    temp.textContent = input;
    return temp.innerHTML.trim();
}

// Function to validate the login form
function validateLoginForm() {
    const firstName = sanitizeInput(document.querySelector('input[placeholder="First name"]').value);
    const lastName = sanitizeInput(document.querySelector('input[placeholder="Last name"]').value);
    const dob = document.getElementById('dob').value;
    const nationality = sanitizeInput(document.getElementById('nationality').value);
    const phone = sanitizeInput(document.querySelector('input[placeholder="Phone Number"]').value);
    const password = document.querySelector('input[type="password"]').value;
    const confirmPassword = document.querySelectorAll('input[type="password"]')[1].value;

    // Name validation
    if (firstName === '' || lastName === '') {
        alert('Please enter both first and last name');
        return false;
    }

    // Date of birth validation
    if (dob === '') {
        alert('Please enter your date of birth');
        return false;
    }

    // Nationality validation
    if (nationality === '') {
        alert('Please enter your nationality');
        return false;
    }

    // Phone validation
    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(phone)) {
        alert('Please enter a valid phone number (10-15 digits)');
        return false;
    }

    // Password validation
    if (password.length < 8) {
        alert('Password must be at least 8 characters long');
        return false;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return false;
    }

    return true;
}

// Attach validation to login form
const loginForm = document.querySelector('.Homepage form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        if (!validateLoginForm()) {
            e.preventDefault();
        }
    });
}

/*
========================================
🔐 SERVER-SIDE SECURITY REMINDER
----------------------------------------
✔ Always sanitize inputs again on the server.
✔ Hash passwords using bcrypt (Node.js example):
    import bcrypt from 'bcrypt';
    const hashed = await bcrypt.hash(password, 10);
✔ Compare on login:
    const match = await bcrypt.compare(password, hashedPassword);
========================================
*/
