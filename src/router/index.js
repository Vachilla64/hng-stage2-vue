
import { createRouter, createWebHistory } from 'vue-router';
import { useAuth } from '../composables/useAuth';

import AppLayout from '../layouts/AppLayout.vue';
import LandingPage from '../pages/LandingPage.vue';
import AuthLayout from '../components/AuthLayout.vue';
import LoginPage from '../pages/LoginPage.vue';
import SignupPage from '../pages/SignupPage.vue';
import DashboardPage from '../pages/DashboardPage.vue';
import TicketManagementPage from '../pages/TicketManagementPage.vue';
import NotFound from '../pages/NotFound.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            component: AppLayout, // App.vue provides the main layout wrapper
            children: [
                {
                    path: '',
                    name: 'Landing',
                    component: LandingPage
                },
                // Protected Routes - require meta: requiresAuth
                {
                    path: '/dashboard',
                    name: 'Dashboard',
                    component: DashboardPage,
                    meta: { requiresAuth: true }
                },
                {
                    path: '/tickets',
                    name: 'Tickets',
                    component: TicketManagementPage,
                    meta: { requiresAuth: true }
                },
            ]
        },
        // Authentication Routes - uses a different, non-max-width layout
        {
            path: '/auth',
            component: AuthLayout,
            children: [
                {
                    path: 'login',
                    name: 'Login',
                    component: LoginPage
                },
                {
                    path: 'signup',
                    name: 'Signup',
                    component: SignupPage
                },
            ]
        },
    ]
});

// Global Navigation Guard for Protected Routes
router.beforeEach((to, from, next) => {
    const { isAuthenticated } = useAuth();
    
    // Check if the route requires authentication
    if (to.meta.requiresAuth && !isAuthenticated.value) {
        // Core Rule: Unauthorized access must redirect to /auth/login
        next({ name: 'Login' });
    } else if ((to.name === 'Login' || to.name === 'Signup') && isAuthenticated.value) {
        // If logged in, redirect away from auth pages to dashboard
        next({ name: 'Dashboard' });
    } else {
        next(); // Proceed as normal
    }
});

export default router;

// Add catch-all 404 route at the end
router.addRoute({ path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound });
