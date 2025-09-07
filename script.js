// Wednesday Website JavaScript - Enhanced

document.addEventListener("DOMContentLoaded", function() {
    // Mobile menu toggle
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function() {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            const href = this.getAttribute("href");
            if (href.startsWith("#")) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            }
        });
    });

    // Enhanced Search functionality
    const searchInput = document.querySelector(".search-input");
    const searchBtn = document.querySelector(".search-btn");
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener("click", function() {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                performSearch(searchTerm);
            }
        });
        
        searchInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                const searchTerm = this.value.trim();
                if (searchTerm) {
                    performSearch(searchTerm);
                }
            }
        });

        // Add search suggestions
        searchInput.addEventListener("input", function() {
            const searchTerm = this.value.trim();
            if (searchTerm.length > 2) {
                showSearchSuggestions(searchTerm);
            } else {
                hideSearchSuggestions();
            }
        });
    }

    // Enhanced Sign-in button functionality
    const signInBtn = document.querySelector(".sign-in-btn");
    if (signInBtn) {
        signInBtn.addEventListener("click", function(e) {
            e.preventDefault();
            showSignInModal();
        });
    }

    // Collage card animations
    const collageCards = document.querySelectorAll(".collage-card, .featured-card");
    collageCards.forEach(card => {
        card.addEventListener("mouseenter", function() {
            this.style.zIndex = "10";
        });
        
        card.addEventListener("mouseleave", function() {
            this.style.zIndex = "1";
        });
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("fade-in-up");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(".content-card, .collage-card, .featured-card, .character-card, .episode-card, .season-card");
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Navbar background on scroll
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", function() {
        if (window.scrollY > 100) {
            navbar.style.background = "rgba(0, 0, 0, 0.95)";
        } else {
            navbar.style.background = "rgba(0, 0, 0, 0.9)";
        }
    });

    // Parallax effect for hero section
    const hero = document.querySelector(".hero");
    window.addEventListener("scroll", function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        if (hero) {
            hero.style.transform = 	ranslateY(px);
        }
    });

    // Card link hover effects
    const cardLinks = document.querySelectorAll(".card-link");
    cardLinks.forEach(link => {
        link.addEventListener("mouseenter", function() {
            this.style.transform = "translateY(-2px) scale(1.05)";
        });
        
        link.addEventListener("mouseleave", function() {
            this.style.transform = "translateY(0) scale(1)";
        });
    });

    // Episode card play button functionality
    const episodeCards = document.querySelectorAll(".episode-card");
    episodeCards.forEach(card => {
        const playBtn = card.querySelector(".episode-overlay");
        if (playBtn) {
            playBtn.addEventListener("click", function() {
                const episodeTitle = card.querySelector("h3").textContent;
                showEpisodeModal(episodeTitle);
            });
        }
    });

    // Season card functionality
    const seasonCards = document.querySelectorAll(".season-card");
    seasonCards.forEach(card => {
        card.addEventListener("click", function() {
            const seasonTitle = card.querySelector("h4").textContent;
            showSeasonModal(seasonTitle);
        });
    });
});

// Enhanced Search function
function performSearch(searchTerm) {
    console.log("Searching for:", searchTerm);
    
    // Create search results modal
    showSearchResults(searchTerm);
}

// Show search suggestions
function showSearchSuggestions(term) {
    const suggestions = [
        "Wednesday Addams", "Nevermore Academy", "Enid Sinclair", 
        "Tyler Galpin", "Bianca Barclay", "Episodes", "Characters", 
        "Season 1", "Season 2", "Season 3", "Tim Burton", "Jenna Ortega"
    ];
    
    const filteredSuggestions = suggestions.filter(suggestion => 
        suggestion.toLowerCase().includes(term.toLowerCase())
    );
    
    if (filteredSuggestions.length > 0) {
        // Create suggestions dropdown (simplified for demo)
        console.log("Suggestions:", filteredSuggestions);
    }
}

function hideSearchSuggestions() {
    // Hide suggestions dropdown
}

// Sign-in Modal
function showSignInModal() {
    const modal = document.createElement("div");
    modal.className = "signin-modal";
    modal.innerHTML = 
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Welcome to Nevermore</h2>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Choose your way to enter the dark world of Wednesday:</p>
                    <div class="auth-options">
                        <button class="auth-btn login-btn" onclick="window.location.href='login.html'">
                            <i class="fas fa-user"></i>
                            <span>Login</span>
                        </button>
                        <button class="auth-btn signup-btn" onclick="showSignUpForm()">
                            <i class="fas fa-user-plus"></i>
                            <span>Sign Up</span>
                        </button>
                        <button class="auth-btn guest-btn" onclick="enterAsGuest()">
                            <i class="fas fa-ghost"></i>
                            <span>Enter as Guest</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    ;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector(".close-modal");
    const overlay = modal.querySelector(".modal-overlay");
    
    closeBtn.addEventListener("click", () => {
        document.body.removeChild(modal);
    });
    
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            document.body.removeChild(modal);
        }
    });
}

// Sign-up form
function showSignUpForm() {
    const modal = document.createElement("div");
    modal.className = "signup-modal";
    modal.innerHTML = 
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Join Nevermore Academy</h2>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <form class="signup-form">
                        <div class="form-group">
                            <label for="signup-username">Username</label>
                            <input type="text" id="signup-username" name="username" placeholder="Choose your username" required>
                        </div>
                        <div class="form-group">
                            <label for="signup-email">Email</label>
                            <input type="email" id="signup-email" name="email" placeholder="Enter your email" required>
                        </div>
                        <div class="form-group">
                            <label for="signup-password">Password</label>
                            <input type="password" id="signup-password" name="password" placeholder="Create a password" required>
                        </div>
                        <div class="form-group">
                            <label for="signup-confirm">Confirm Password</label>
                            <input type="password" id="signup-confirm" name="confirm" placeholder="Confirm your password" required>
                        </div>
                        <button type="submit" class="submit-btn">Join Nevermore</button>
                    </form>
                    <div class="form-footer">
                        <p>Already have an account? <a href="login.html">Login here</a></p>
                    </div>
                </div>
            </div>
        </div>
    ;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector(".close-modal");
    const overlay = modal.querySelector(".modal-overlay");
    
    closeBtn.addEventListener("click", () => {
        document.body.removeChild(modal);
    });
    
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            document.body.removeChild(modal);
        }
    });
    
    // Form submission
    const form = modal.querySelector(".signup-form");
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Account created successfully! Welcome to Nevermore Academy!");
        document.body.removeChild(modal);
    });
}

// Enter as guest
function enterAsGuest() {
    alert("Welcome, guest! You can explore the website but some features may be limited.");
    // Remove any existing modals
    const existingModal = document.querySelector(".signin-modal");
    if (existingModal) {
        document.body.removeChild(existingModal);
    }
}

// Search results modal
function showSearchResults(searchTerm) {
    const modal = document.createElement("div");
    modal.className = "search-modal";
    modal.innerHTML = 
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Search Results for ""</h2>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="search-results">
                        <p>Search functionality would be implemented here with real results.</p>
                        <p>For now, you can explore the different sections of the website:</p>
                        <div class="search-suggestions">
                            <a href="episodes.html" class="search-link">Episodes</a>
                            <a href="characters.html" class="search-link">Characters</a>
                            <a href="about.html" class="search-link">About Wednesday</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector(".close-modal");
    const overlay = modal.querySelector(".modal-overlay");
    
    closeBtn.addEventListener("click", () => {
        document.body.removeChild(modal);
    });
    
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            document.body.removeChild(modal);
        }
    });
}

// Episode modal
function showEpisodeModal(episodeTitle) {
    const modal = document.createElement("div");
    modal.className = "episode-modal";
    modal.innerHTML = 
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2></h2>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Episode player would be implemented here.</p>
                    <p>This is a demo - in a real implementation, this would show the actual episode player.</p>
                    <div class="episode-actions">
                        <button class="play-btn">Play Episode</button>
                        <button class="add-to-watchlist-btn">Add to Watchlist</button>
                    </div>
                </div>
            </div>
        </div>
    ;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector(".close-modal");
    const overlay = modal.querySelector(".modal-overlay");
    
    closeBtn.addEventListener("click", () => {
        document.body.removeChild(modal);
    });
    
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            document.body.removeChild(modal);
        }
    });
}

// Season modal
function showSeasonModal(seasonTitle) {
    const modal = document.createElement("div");
    modal.className = "season-modal";
    modal.innerHTML = 
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2></h2>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Season information and episode list would be displayed here.</p>
                    <p>This is a demo - in a real implementation, this would show the season details.</p>
                    <div class="season-actions">
                        <button class="watch-season-btn">Watch Season</button>
                        <button class="season-info-btn">Season Info</button>
                    </div>
                </div>
            </div>
        </div>
    ;
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector(".close-modal");
    const overlay = modal.querySelector(".modal-overlay");
    
    closeBtn.addEventListener("click", () => {
        document.body.removeChild(modal);
    });
    
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            document.body.removeChild(modal);
        }
    });
}

// Utility function for smooth animations
function animateElement(element, animationClass, duration = 600) {
    element.classList.add(animationClass);
    setTimeout(() => {
        element.classList.remove(animationClass);
    }, duration);
}

// Add loading animation
window.addEventListener("load", function() {
    document.body.classList.add("loaded");
    
    // Animate hero content
    const heroTitle = document.querySelector(".hero-title");
    const heroSubtitle = document.querySelector(".hero-subtitle");
    
    if (heroTitle) {
        setTimeout(() => {
            heroTitle.style.opacity = "1";
            heroTitle.style.transform = "translateY(0)";
        }, 300);
    }
    
    if (heroSubtitle) {
        setTimeout(() => {
            heroSubtitle.style.opacity = "1";
            heroSubtitle.style.transform = "translateY(0)";
        }, 600);
    }
});

// Add CSS for modals and enhanced interactions
const style = document.createElement("style");
style.textContent = 
    /* Modal Styles */
    .signin-modal, .signup-modal, .search-modal, .episode-modal, .season-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
    }
    
    .modal-content {
        background: rgba(0, 0, 0, 0.9);
        border: 2px solid #FFD700;
        border-radius: 20px;
        max-width: 500px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 215, 0, 0.3);
        backdrop-filter: blur(10px);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 2rem 2rem 1rem 2rem;
        border-bottom: 1px solid rgba(255, 215, 0, 0.2);
    }
    
    .modal-header h2 {
        font-family: "Creepster", cursive;
        font-size: 1.8rem;
        color: #FFD700;
        margin: 0;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
    }
    
    .close-modal {
        background: none;
        border: none;
        color: #FFD700;
        font-size: 2rem;
        cursor: pointer;
        transition: all 0.3s ease;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
    }
    
    .close-modal:hover {
        background: rgba(255, 215, 0, 0.1);
        transform: scale(1.1);
    }
    
    .modal-body {
        padding: 2rem;
    }
    
    .modal-body p {
        color: rgba(255, 255, 255, 0.9);
        line-height: 1.6;
        margin-bottom: 1.5rem;
    }
    
    /* Auth Options */
    .auth-options {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-top: 2rem;
    }
    
    .auth-btn {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem 2rem;
        background: linear-gradient(45deg, #FFD700, #FFA500);
        border: none;
        border-radius: 10px;
        color: #000000;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 1px;
    }
    
    .auth-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 20px rgba(255, 215, 0, 0.4);
        background: linear-gradient(45deg, #FFA500, #FFD700);
    }
    
    .auth-btn i {
        font-size: 1.2rem;
    }
    
    /* Form Styles */
    .signup-form {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }
    
    .form-group {
        display: flex;
        flex-direction: column;
    }
    
    .form-group label {
        color: #FFD700;
        font-weight: 500;
        margin-bottom: 0.5rem;
    }
    
    .form-group input {
        padding: 1rem;
        border: 2px solid rgba(255, 215, 0, 0.3);
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        font-size: 1rem;
        transition: all 0.3s ease;
    }
    
    .form-group input:focus {
        outline: none;
        border-color: #FFD700;
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
        background: rgba(255, 255, 255, 0.15);
    }
    
    .form-group input::placeholder {
        color: rgba(255, 255, 255, 0.5);
    }
    
    .submit-btn {
        padding: 1rem 2rem;
        background: linear-gradient(45deg, #FFD700, #FFA500);
        border: none;
        border-radius: 10px;
        color: #000000;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 1px;
    }
    
    .submit-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 20px rgba(255, 215, 0, 0.4);
        background: linear-gradient(45deg, #FFA500, #FFD700);
    }
    
    .form-footer {
        text-align: center;
        margin-top: 1.5rem;
        padding-top: 1.5rem;
        border-top: 1px solid rgba(255, 215, 0, 0.2);
    }
    
    .form-footer a {
        color: #FFD700;
        text-decoration: none;
        transition: color 0.3s ease;
    }
    
    .form-footer a:hover {
        color: #ffffff;
        text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
    }
    
    /* Search Results */
    .search-suggestions {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-top: 1rem;
    }
    
    .search-link {
        display: block;
        padding: 0.75rem 1rem;
        background: rgba(255, 215, 0, 0.1);
        border: 1px solid rgba(255, 215, 0, 0.3);
        border-radius: 8px;
        color: #FFD700;
        text-decoration: none;
        transition: all 0.3s ease;
    }
    
    .search-link:hover {
        background: rgba(255, 215, 0, 0.2);
        border-color: #FFD700;
        transform: translateX(10px);
    }
    
    /* Episode/Season Actions */
    .episode-actions, .season-actions {
        display: flex;
        gap: 1rem;
        margin-top: 2rem;
    }
    
    .play-btn, .add-to-watchlist-btn, .watch-season-btn, .season-info-btn {
        flex: 1;
        padding: 0.75rem 1.5rem;
        background: linear-gradient(45deg, #FFD700, #FFA500);
        border: none;
        border-radius: 8px;
        color: #000000;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 1px;
    }
    
    .play-btn:hover, .add-to-watchlist-btn:hover, .watch-season-btn:hover, .season-info-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);
        background: linear-gradient(45deg, #FFA500, #FFD700);
    }
    
    /* Mobile Responsive */
    @media (max-width: 768px) {
        .modal-content {
            margin: 1rem;
            max-width: none;
        }
        
        .modal-header, .modal-body {
            padding: 1.5rem;
        }
        
        .auth-options {
            gap: 0.75rem;
        }
        
        .auth-btn {
            padding: 0.75rem 1.5rem;
            font-size: 0.9rem;
        }
        
        .episode-actions, .season-actions {
            flex-direction: column;
        }
    }
    
    /* Enhanced Sign-in Button */
    .sign-in-btn {
        position: relative;
        overflow: hidden;
    }
    
    .sign-in-btn::before {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transition: left 0.5s;
    }
    
    .sign-in-btn:hover::before {
        left: 100%;
    }
    
    /* Loading States */
    .loaded .hero-title,
    .loaded .hero-subtitle {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    @media (max-width: 768px) {
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: rgba(0, 0, 0, 0.95);
            backdrop-filter: blur(10px);
            padding: 1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
    }
;
document.head.appendChild(style);
