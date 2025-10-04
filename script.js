// script.js

// --- Global Routing Logic ---
// This function decides whether to show the SignUp or Login page.
function checkSetup() {
    const currentPage = window.location.pathname.split('/').pop();
    const isSetupComplete = localStorage.getItem('isSetupComplete');

    if (!isSetupComplete) {
        // If setup is not done, user MUST be on signup page.
        if (currentPage !== 'signup.html') {
            window.location.replace('signup.html');
        }
    } else {
        // If setup IS done, user MUST NOT be on signup page.
        // Send them to login if they try to access signup again.
        if (currentPage === 'signup.html') {
            window.location.replace('login.html');
        }
    }
}

// Run the check as soon as the script loads
checkSetup();


// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    
    // Universal Logic: Toggle Password Visibility
    const allPasswordToggles = document.querySelectorAll('.toggle-password');
    allPasswordToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const passwordInput = toggle.previousElementSibling;
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggle.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                toggle.textContent = '👁️';
            }
        });
    });

    // --- Page-specific Logic ---

    // SignUp Page (signup.html)
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const masterKey = document.getElementById('masterKey').value;
            const confirmKey = document.getElementById('confirmKey').value;

            if (!masterKey || masterKey.length < 8) {
                alert('Master Key must be at least 8 characters long.');
                return;
            }
            if (masterKey !== confirmKey) {
                alert('Passwords do not match!');
                return;
            }
            
            // Simulate saving the master key and completing setup
            localStorage.setItem('isSetupComplete', 'true');
            alert('Vault created successfully! You will now be taken to your vault.');
            // After signup, log the user in directly
            window.location.href = 'index.html';
        });
    }

    // Login Page (login.html)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const masterKey = document.getElementById('masterKeyLogin').value;

            if (!masterKey) {
                alert('Please enter your Master Key.');
                return;
            }
            // In a real app, you'd verify the hash.
            alert('Unlocked!');
            window.location.href = 'index.html';
        });
    }

     const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            // Tampilkan dialog konfirmasi sebelum logout
            if (confirm('Are you sure you want to log out?')) {
                // Jika pengguna setuju, arahkan kembali ke halaman login
                alert('You have been logged out.');
                window.location.replace('login.html');
            }
        });
    }

    // Add/Edit Form Page (form.html)
    const deleteBtn = document.getElementById('delete-btn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this account?')) {
                alert('Account deleted.');
                window.location.href = 'index.html';
            }
        });
    }

   
    // Check if we are in "edit" mode from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('mode') === 'edit') {
        const pageTitle = document.getElementById('form-title');
        const serviceInput = document.getElementById('serviceName');
        const usernameInput = document.getElementById('username');
        
        if (pageTitle) pageTitle.textContent = 'Edit Account';
        if (serviceInput) serviceInput.value = 'Gmail';
        if (usernameInput) usernameInput.value = 'example@gmail.com';
        if (deleteBtn) deleteBtn.style.display = 'block';
    }
});