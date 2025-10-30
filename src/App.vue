<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
   <div class="flex flex-col min-h-screen w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 wave-background">
    <AppHeader v-if="isAuthenticated" />
    <main class="flex-grow">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
