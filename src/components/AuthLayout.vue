
<script setup>
import { RouterView, useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute();
const isLoginPage = computed(() => route.path === '/auth/login');
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
    <!-- Decorative Circles -->
    <div 
      class="absolute top-0 -right-40 w-80 h-80 bg-red-600/20 rounded-full blur-3xl -z-10"
      aria-hidden="true"
    />
    <div 
      class="absolute bottom-0 -left-60 w-96 h-96 bg-green-600/20 rounded-full blur-3xl -z-10"
      aria-hidden="true"
    />

    <div class="z-10 w-full max-w-md bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700/50">
      <h2 class="text-3xl font-extrabold text-white text-center mb-6">
        {{ isLoginPage ? 'Sign In' : 'Create Account' }}
      </h2>
      
      <!-- The current auth page (Login or Signup) will be rendered here -->
      <RouterView />
    </div>
    
    <p class="mt-8 text-sm text-gray-500">
      &copy; TicketTrack | Vue Version
    </p>
  </div>
</template>
