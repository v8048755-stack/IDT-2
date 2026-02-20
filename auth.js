/* ========================================
   AUTHENTICATION MODULE
   ======================================== */

class AuthManager {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.getCurrentUser();
    }

    // Load users from localStorage
    loadUsers() {
        const savedUsers = localStorage.getItem('smarttravel_users');
        return savedUsers ? JSON.parse(savedUsers) : this.getDefaultUsers();
    }

    // Default demo users
    getDefaultUsers() {
        return [
            {
                id: 1,
                email: 'demo@example.com',
                password: 'Password123', // In production, this should be hashed
                name: 'Demo User',
                phone: '+1 (555) 123-4567',
                bookings: []
            }
        ];
    }

    // Save users to localStorage
    saveUsers() {
        localStorage.setItem('smarttravel_users', JSON.stringify(this.users));
    }

    // Register a new user
    register(email, password, name, phone) {
        // Validate inputs
        if (!this.validateEmail(email)) {
            return { success: false, message: 'Invalid email format' };
        }

        if (password.length < 8) {
            return { success: false, message: 'Password must be at least 8 characters' };
        }

        // Check if user already exists
        if (this.users.some(user => user.email === email)) {
            return { success: false, message: 'Email already registered' };
        }

        // Create new user
        const newUser = {
            id: Math.max(...this.users.map(u => u.id), 0) + 1,
            email,
            password, // In production, hash this password
            name,
            phone,
            bookings: []
        };

        this.users.push(newUser);
        this.saveUsers();

        return { success: true, message: 'Registration successful. Please login.' };
    }

    // Login user
    login(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);

        if (user) {
            this.currentUser = user;
            localStorage.setItem('smarttravel_currentUser', JSON.stringify(user));
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            return { success: true, message: 'Login successful' };
        }

        return { success: false, message: 'Invalid email or password' };
    }

    // Logout user
    logout() {
        this.currentUser = null;
        localStorage.removeItem('smarttravel_currentUser');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
    }

    // Get current user
    getCurrentUser() {
        const savedUser = localStorage.getItem('smarttravel_currentUser');
        return savedUser ? JSON.parse(savedUser) : null;
    }

    // Update user profile
    updateProfile(name, phone) {
        if (this.currentUser) {
            this.currentUser.name = name;
            this.currentUser.phone = phone;

            const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
            if (userIndex !== -1) {
                this.users[userIndex] = this.currentUser;
            }

            this.saveUsers();
            localStorage.setItem('smarttravel_currentUser', JSON.stringify(this.currentUser));
            return { success: true, message: 'Profile updated successfully' };
        }

        return { success: false, message: 'No user logged in' };
    }

    // Add booking to user
    addBooking(booking) {
        if (this.currentUser) {
            booking.id = Date.now(); // Simple ID generation
            booking.date = new Date().toISOString();
            this.currentUser.bookings.push(booking);

            const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
            if (userIndex !== -1) {
                this.users[userIndex] = this.currentUser;
            }

            this.saveUsers();
            localStorage.setItem('smarttravel_currentUser', JSON.stringify(this.currentUser));
            return { success: true, bookingId: booking.id, message: 'Booking saved' };
        }

        return { success: false, message: 'No user logged in' };
    }

    // Get user bookings
    getBookings() {
        return this.currentUser ? this.currentUser.bookings : [];
    }

    // Cancel booking
    cancelBooking(bookingId) {
        if (this.currentUser) {
            const bookingIndex = this.currentUser.bookings.findIndex(b => b.id === bookingId);
            if (bookingIndex !== -1) {
                this.currentUser.bookings.splice(bookingIndex, 1);
                this.saveUsers();
                localStorage.setItem('smarttravel_currentUser', JSON.stringify(this.currentUser));
                return { success: true, message: 'Booking cancelled' };
            }
        }

        return { success: false, message: 'Booking not found' };
    }

    // Validate email
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Check if user is authenticated
    isAuthenticated() {
        return this.currentUser !== null && localStorage.getItem('isLoggedIn') === 'true';
    }
}

// Create global auth manager instance
const authManager = new AuthManager();

// ========================================
// EXPORT AUTH MANAGER
// ========================================

window.authManager = authManager;
