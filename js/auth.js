// Update login links to include redirect URL
function updateLoginLinks() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.login-btn').forEach(btn => {
        if (!btn.href.includes('login.html')) return;
        
        // Don't add redirect if already on login page
        if (currentPage === 'login.html') return;
        
        // Add current page as redirect parameter
        const separator = btn.href.includes('?') ? '&' : '?';
        btn.href = `${btn.href}${separator}redirect=${encodeURIComponent(currentPage)}`;
    });
}

// Check login status and update UI
function checkLoginStatus() {
    const urlParams = new URLSearchParams(window.location.search);
    const loginBtn = document.querySelector('.login-btn');
    
    if (!loginBtn) return;
    
    // Check for successful login
    if (urlParams.has('loggedin')) {
        showWelcomeMessage();
        updateLoginUI(true);
        
        // Remove the loggedin parameter from URL without refreshing
        const newUrl = window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
    } else if (localStorage.getItem('isLoggedIn') === 'true') {
        updateLoginUI(true);
    } else {
        updateLoginUI(false);
    }
}

// Show welcome message after login
function showWelcomeMessage() {
    const welcomeMessage = document.createElement('div');
    welcomeMessage.className = 'alert alert-success alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3';
    welcomeMessage.style.zIndex = '1060';
    welcomeMessage.role = 'alert';
    welcomeMessage.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        Welcome back! You've successfully logged in.
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    document.body.appendChild(welcomeMessage);
    
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        const bsAlert = new bootstrap.Alert(welcomeMessage);
        bsAlert.close();
    }, 5000);
}

// Update the login button based on login status
function updateLoginUI(isLoggedIn) {
    const loginBtn = document.querySelector('.login-btn');
    if (!loginBtn) return;
    
    if (isLoggedIn) {
        // User is logged in - show account dropdown
        loginBtn.outerHTML = `
            <div class="dropdown">
                <button class="btn btn-warning dropdown-toggle" type="button" id="userDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                    <i class="fas fa-user me-1"></i> My Account
                </button>
                <div class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                    <a class="dropdown-item" href="#"><i class="fas fa-user-circle me-2"></i>Profile</a>
                    <a class="dropdown-item" href="#"><i class="fas fa-cog me-2"></i>Settings</a>
                    <div class="dropdown-divider"></div>
                    <a class="dropdown-item text-danger" href="#" id="logoutBtn">
                        <i class="fas fa-sign-out-alt me-2"></i>Logout
                    </a>
                </div>
            </div>
        `;
        
        // Add logout functionality
        document.addEventListener('click', function(e) {
            if (e.target.id === 'logoutBtn' || e.target.closest('#logoutBtn')) {
                e.preventDefault();
                localStorage.removeItem('isLoggedIn');
                window.location.href = 'index.html';
            }
        });
    } else {
        // User is not logged in - show login button
        loginBtn.outerHTML = `
            <a href="login.html" class="btn btn-warning">
                <i class="fas fa-sign-in-alt me-1"></i> Login
            </a>
        `;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Update login links with redirect URLs
    updateLoginLinks();
    
    // Check login status
    checkLoginStatus();
    
    // Add active class to current page in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkPage = link.getAttribute('href').split('?')[0];
        if (linkPage === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });
});
