
<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { useAuth } from '../composables/useAuth';
import { ref } from 'vue';

const { user, logout } = useAuth();
const router = useRouter();
const menuOpen = ref(false);

const handleLogout = () => {
    // Clear the session and redirect to the landing page
    logout();
    router.push('/');
};
</script>

<template>
  <header class="py-4 border-b border-gray-700/50 mb-8">
    <div class="flex justify-between items-center w-full">
      <div class="flex items-center space-x-6">
        <RouterLink to="/dashboard" class="text-2xl font-bold text-pink-500 hover:text-blue-300 transition-colors">
          TicketTrack
        </RouterLink>
        <nav class="hidden sm:flex space-x-4">
          <RouterLink 
            to="/dashboard" 
            class="text-gray-300 hover:text-white px-3 py-1 rounded-md transition-colors font-medium"
          >
            Dashboard
          </RouterLink>
          <RouterLink 
            to="/tickets" 
            class="text-gray-300 hover:text-white px-3 py-1 rounded-md transition-colors font-medium"
          >
            Tickets
          </RouterLink>
        </nav>
      </div>

      <div class="flex items-center space-x-3 sm:space-x-4">
        <button
          class="sm:hidden inline-flex items-center justify-center rounded-md border border-gray-700/50 px-3 py-2 text-gray-300 hover:text-white"
          aria-label="Toggle navigation"
          @click="menuOpen = !menuOpen"
        >
          ☰
        </button>
        <span class="text-sm text-gray-400 hidden sm:block">
          Logged in as: <strong class="text-white">{{ user?.email || 'N/A' }}</strong>
        </span>
        <button
          @click="handleLogout"
          class="rounded-md bg-pink-600 px-3 py-1.5 text-sm font-semibold !text-white shadow-sm hover:bg-pink-500 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>

    <!-- Mobile nav -->
    <nav v-if="menuOpen" class="mt-3 sm:hidden flex flex-col gap-2">
      <RouterLink 
        to="/dashboard" 
        class="text-gray-300 hover:text-white px-3 py-2 rounded-md transition-colors font-medium"
        @click="menuOpen = false"
      >
        Dashboard
      </RouterLink>
      <RouterLink 
        to="/tickets" 
        class="text-gray-300 hover:text-white px-3 py-2 rounded-md transition-colors font-medium"
        @click="menuOpen = false"
      >
        Tickets
      </RouterLink>
    </nav>
  </header>
</template>
