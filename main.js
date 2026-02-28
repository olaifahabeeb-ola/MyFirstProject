const container = document.getElementById('container');
const toSignUp = document.getElementById('to-signup');
const toLogin = document.getElementById('to-login');

// 1. CLOCK WIPE TOGGLES
toSignUp.addEventListener('click', () => container.classList.add('active'));
toLogin.addEventListener('click', () => container.classList.remove('active'));

// 2. LOGIN LOGIC
const loginBtn = document.getElementById('login-submit'); // ADDED THIS LINE
const loginInputs = document.querySelectorAll('.login-layer .input-group input');

loginBtn.addEventListener('click', () => {
    if (loginBtn.classList.contains('loading')) return;

    let hasEmpty = false;
    loginInputs.forEach(input => {
        if (input.value.trim() === "") {
            // Apply shake to the input-group so the icon shakes too!
            input.parentElement.classList.add('error-shake');
            setTimeout(() => input.parentElement.classList.remove('error-shake'), 400);
            hasEmpty = true;
        }
    });

    if (hasEmpty) return;

    loginBtn.classList.add('loading');
    setTimeout(() => {
        loginBtn.classList.remove('loading');
        // Check if admin
        const userValue = document.querySelector('.login-layer input[type="text"]').value;
        if (userValue === "admin") {
            alert("Login Successful!");
        } else {
            loginInputs.forEach(i => {
                i.parentElement.classList.add('error-shake');
                setTimeout(() => i.parentElement.classList.remove('error-shake'), 400);
            });
        }
    }, 1500);
});

// 3. REGISTER LOGIC
const regBtn = document.getElementById('register-submit');
const regInputs = document.querySelectorAll('.register-layer .input-group input');

regBtn.addEventListener('click', () => {
    if (regBtn.classList.contains('loading')) return;

    let hasEmpty = false;
    regInputs.forEach(input => {
        if (input.value.trim() === "") {
            input.parentElement.classList.add('error-shake');
            setTimeout(() => input.parentElement.classList.remove('error-shake'), 400);
            hasEmpty = true;
        }
    });

    if (!hasEmpty) {
        regBtn.classList.add('loading');
        setTimeout(() => {
            regBtn.classList.remove('loading');
            alert("Registration Account Created!");
            container.classList.remove('active'); // Clock wipe back to login
        }, 1500);
    }
});