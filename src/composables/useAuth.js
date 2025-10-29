
import { ref, computed } from 'vue';

// The key we must use for the simulated session token
const SESSION_TOKEN_KEY = 'ticketapp_session';
const DEFAULT_USER = { userId: 'vue-12345', email: 'user@test.com' };

// Global state using Vue's ref
const isAuthenticated = ref(false);
const user = ref(null);

// Initialize auth state from localStorage on script load
const token = localStorage.getItem(SESSION_TOKEN_KEY);
if (token) {
    isAuthenticated.value = true;
    user.value = DEFAULT_USER;
}

/**
 * A Vue Composable for managing simulated authentication state.
 */
export function useAuth() {

    const login = (email, password) => {
        if (email !== 'user@test.com' || password !== 'password123') {
            return false;
        }
        const token = crypto.randomUUID();
        localStorage.setItem(SESSION_TOKEN_KEY, token);
        isAuthenticated.value = true;
        user.value = { userId: token.slice(0, 8), email };
        return true;
    };

    const signup = (email) => {
        // Signup is functionally the same as login for simulation
        return login(email);
    };

    const logout = () => {
        localStorage.removeItem(SESSION_TOKEN_KEY);
        // Reset global state
        isAuthenticated.value = false;
        user.value = null;
    };

    return {
        isAuthenticated: computed(() => isAuthenticated.value),
        user: computed(() => user.value),
        login,
        signup,
        logout,
    };
}
