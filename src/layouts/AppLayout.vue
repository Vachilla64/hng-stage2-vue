<script setup>
import { RouterView } from 'vue-router';
import AppFooter from '../components/AppFooter.vue';
import AppHeader from '../components/AppHeader.vue';
import { useAuth } from '../composables/useAuth';

const { isAuthenticated } = useAuth();
</script>

<template>
  <div class="flex flex-col min-h-screen w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
    <AppHeader v-if="isAuthenticated" />
    <main class="flex-grow">
      <RouterView />
    </main>
    <AppFooter />
  </div>
  
</template>


