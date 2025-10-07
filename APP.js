// ---------------- Registration ----------------
const registerForm = document.getElementById('registerForm');
if(registerForm){
    registerForm.addEventListener('submit', function(e){
        e.preventDefault();

        const firstName = document.getElementById('firstName').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        let users = JSON.parse(localStorage.getItem('users')) || [];

        if(users.some(user => user.email === email)){
            alert("User already exists!");
            return;
        }

        users.push({firstName, email, password});
        localStorage.setItem('users', JSON.stringify(users));

        alert("Registration successful!");
        window.location.href = 'login.html';
    });
}

// ---------------- Login ----------------
const loginForm = document.getElementById('loginForm');
if(loginForm){
    loginForm.addEventListener('submit', function(e){
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        let users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if(user){
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            window.location.href = 'dashboard.html';
        } else {
            alert("Invalid email or password!");
        }
    });
}

// ---------------- Dashboard ----------------
const dashboard = document.getElementById('dashboard');
if(dashboard){
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if(!loggedInUser){
        window.location.href = 'login.html';
    } else {
        dashboard.innerHTML = `<h1>Welcome, ${loggedInUser.firstName}!</h1>`;
    }

    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('loggedInUser');
        window.location.href = 'login.html';
    });
}
