// Create particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Password toggle
document.getElementById('togglePassword').addEventListener('click', function() {
    const passwordInput = document.getElementById('password');
    const icon = this;
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
});

// Form validation and submit
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !password) {
        alert('Please fill in all fields.');
        return;
    }
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email.');
        return;
    }
    console.log('Login attempt:', { email, password, remember: document.getElementById('remember').checked });
    alert('Login submitted! Check console for details.');
});

// Social login alerts
function socialLogin(provider) {
    alert(`Logging in with ${provider}`);
}

// Page load animation
window.addEventListener('load', function() {
    createParticles();
    document.querySelector('.login-card').style.opacity = '1';
});
