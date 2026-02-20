/* ========================================
   SMART TRAVEL WEBSITE - MAIN JAVASCRIPT
   ======================================== */

// ========================================
// DOM ELEMENTS
// ========================================

const menuToggle = document.getElementById('menuToggle');
const navItems = document.getElementById('navItems');
const searchForm = document.getElementById('searchForm');
const searchSection = document.getElementById('searchSection');
const authBtn = document.getElementById('authBtn');

// ========================================
// NAVIGATION MENU TOGGLE
// ========================================

menuToggle?.addEventListener('click', function() {
    navItems.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', navItems.classList.contains('active'));
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-items a').forEach(link => {
    link.addEventListener('click', () => {
        navItems.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// ========================================
// SEARCH FUNCTIONALITY
// ========================================

searchForm?.addEventListener('submit', function(e) {
    e.preventDefault();
    performSearch(e);
});

function performSearch(event) {
    if (event) {
        event.preventDefault();
    }

    // Get form values
    const tripType = document.getElementById('tripType').value;
    const origin = document.getElementById('origin').value;
    const destination = document.getElementById('destination').value;
    const departDate = document.getElementById('departDate').value;
    const returnDate = document.getElementById('returnDate').value;
    const travelers = document.getElementById('travelers').value;

    // Validate form
    if (!tripType || !origin || !destination || !departDate) {
        alert('Please fill in all required fields');
        return;
    }

    // Build query string
    const params = new URLSearchParams({
        type: tripType,
        from: origin,
        to: destination,
        depart: departDate,
        return: returnDate || '',
        travelers: travelers
    });

    // Redirect to search results page
    window.location.href = `pages/search-results.html?${params.toString()}`;
}

function scrollToSearch() {
    searchSection?.scrollIntoView({ behavior: 'smooth' });
}

// ========================================
// AUTHENTICATION
// ========================================

function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    updateAuthButton(isLoggedIn === 'true');
}

function updateAuthButton(isLoggedIn) {
    if (isLoggedIn) {
        authBtn.textContent = 'Logout';
        authBtn.href = '#';
        authBtn.onclick = logout;
    } else {
        authBtn.textContent = 'Login';
        authBtn.href = 'pages/auth.html';
        authBtn.onclick = null;
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    updateAuthButton(false);
    alert('You have been logged out.');
}

// ========================================
// FORM VALIDATION
// ========================================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

function validatePhoneNumber(phone) {
    const phoneRegex = /^[0-9\-\+\(\)\s]{10,}$/;
    return phoneRegex.test(phone);
}

// ========================================
// ACCESSIBILITY HELPERS
// ========================================

// Announce to screen readers
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);

    setTimeout(() => {
        announcement.remove();
    }, 1000);
}

// Focus management
function setFocusToElement(element) {
    if (element) {
        element.focus();
        // Scroll into view if needed
        if (!isInViewport(element)) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// ========================================
// STORAGE HELPERS
// ========================================

function saveToLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

function getFromLocalStorage(key) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}

function removeFromLocalStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Format currency
function formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
}

// Format date
function formatDate(dateString, format = 'short') {
    const date = new Date(dateString);

    if (format === 'short') {
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    } else if (format === 'long') {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    }

    return date.toLocaleDateString();
}

// Calculate days between dates
function calculateDaysBetween(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// API MOCK DATA
// ========================================

const mockDestinations = [
    {
        id: 'paris',
        name: 'Paris, France',
        image: 'https://via.placeholder.com/800x400?text=Paris',
        description: 'Experience the magic of the City of Light with its iconic landmarks, world-class museums, and charming cafés.',
        rating: 4.8,
        reviews: 2345,
        highlights: [
            'Eiffel Tower',
            'Louvre Museum',
            'Notre-Dame Cathedral',
            'Seine River Cruise'
        ],
        avgPrice: 1500
    },
    {
        id: 'tokyo',
        name: 'Tokyo, Japan',
        image: 'https://via.placeholder.com/800x400?text=Tokyo',
        description: 'Discover ancient temples and modern technology in the bustling metropolis of Tokyo.',
        rating: 4.9,
        reviews: 1890,
        highlights: [
            'Senso-ji Temple',
            'Tokyo Tower',
            'Shibuya Crossing',
            'Tsukiji Market'
        ],
        avgPrice: 1800
    },
    {
        id: 'newyork',
        name: 'New York, USA',
        image: 'https://via.placeholder.com/800x400?text=New+York',
        description: 'The city that never sleeps offers world-famous attractions, diverse culture, and endless entertainment.',
        rating: 4.7,
        reviews: 3120,
        highlights: [
            'Statue of Liberty',
            'Times Square',
            'Central Park',
            'Broadway Shows'
        ],
        avgPrice: 2000
    },
    {
        id: 'bali',
        name: 'Bali, Indonesia',
        image: 'https://via.placeholder.com/800x400?text=Bali',
        description: 'Relax on pristine beaches and explore ancient temples in this tropical paradise.',
        rating: 4.8,
        reviews: 2567,
        highlights: [
            'Ubud Rice Terraces',
            'Tanah Lot Temple',
            'Beach Clubs',
            'Snorkeling'
        ],
        avgPrice: 800
    },
    {
        id: 'dubai',
        name: 'Dubai, UAE',
        image: 'https://via.placeholder.com/800x400?text=Dubai',
        description: 'Luxury shopping, desert adventures, and ultra-modern architecture in the heart of the desert.',
        rating: 4.6,
        reviews: 1945,
        highlights: [
            'Burj Khalifa',
            'Dubai Mall',
            'Desert Safari',
            'Gold Souk'
        ],
        avgPrice: 1500
    },
    {
        id: 'barcelona',
        name: 'Barcelona, Spain',
        image: 'https://via.placeholder.com/800x400?text=Barcelona',
        description: 'Gothic architecture and vibrant culture in Catalonia\'s dynamic capital city.',
        rating: 4.7,
        reviews: 2234,
        highlights: [
            'Sagrada Familia',
            'Park Güell',
            'Gothic Quarter',
            'Las Ramblas'
        ],
        avgPrice: 1200
    }
];

// ========================================
// EVENT LISTENERS FOR PAGE LOAD
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication status
    checkAuthStatus();

    // Set minimum date for date inputs to today
    const today = new Date().toISOString().split('T')[0];
    const departDate = document.getElementById('departDate');
    const returnDate = document.getElementById('returnDate');

    if (departDate) {
        departDate.min = today;
        departDate.addEventListener('change', function() {
            if (returnDate) {
                returnDate.min = this.value;
            }
        });
    }

    // Add loading state management
    setupLoadingStates();

    // Keyboard navigation support
    setupKeyboardNavigation();
});

// ========================================
// LOADING STATES
// ========================================

function setupLoadingStates() {
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function() {
            const submitBtn = this.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = '⏳ Loading...';
            }
        });
    });
}

// ========================================
// KEYBOARD NAVIGATION
// ========================================

function setupKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        // Skip link support (Alt+S)
        if (e.altKey && e.shiftKey && e.code === 'KeyS') {
            e.preventDefault();
            const skipLink = document.querySelector('.skip-link');
            if (skipLink) {
                skipLink.focus();
            }
        }

        // Close mobile menu on Escape
        if (e.key === 'Escape') {
            navItems?.classList.remove('active');
        }
    });
}

// ========================================
// NETWORK DETECTION
// ========================================

function handleOffline() {
    announceToScreenReader('You are currently offline. Some features may not be available.');
    showNotification('You are offline', 'warning');
}

function handleOnline() {
    announceToScreenReader('You are back online.');
    showNotification('You are back online', 'success');
}

window.addEventListener('offline', handleOffline);
window.addEventListener('online', handleOnline);

// ========================================
// NOTIFICATIONS
// ========================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type}`;
    notification.setAttribute('role', 'alert');
    notification.textContent = message;

    const container = document.querySelector('.container') || document.body;
    container.insertBefore(notification, container.firstChild);

    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// ========================================
// EXPORT FUNCTIONS FOR USE IN OTHER PAGES
// ========================================

window.formatCurrency = formatCurrency;
window.formatDate = formatDate;
window.calculateDaysBetween = calculateDaysBetween;
window.saveToLocalStorage = saveToLocalStorage;
window.getFromLocalStorage = getFromLocalStorage;
window.validateEmail = validateEmail;
window.validatePassword = validatePassword;
window.validatePhoneNumber = validatePhoneNumber;
window.announceToScreenReader = announceToScreenReader;
window.showNotification = showNotification;
window.scrollToSearch = scrollToSearch;
window.performSearch = performSearch;
