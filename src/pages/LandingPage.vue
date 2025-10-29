
<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="relative pt-32 pb-24 overflow-hidden text-center">
    <!-- Wavy SVG Background (match React) -->
    <div class="absolute inset-0 -z-10 w-full h-full">
      <svg class="absolute left-1/2 -translate-x-1/2 top-0" width="1440" height="600" viewBox="0 0 1440 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <path d="M0 318.5C237.5 138.5 448.5 0.5 720 0.5C991.5 0.5 1202.5 138.5 1440 318.5V600H0V318.5Z" fill="url(#wave-gradient)" />
        <defs>
          <linearGradient id="wave-gradient" x1="720" y1="0.5" x2="720" y2="600" gradientUnits="userSpaceOnUse">
            <stop stop-color="#1D4ED8" stop-opacity="0.3" />
            <stop offset="1" stop-color="#111827" stop-opacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <!-- Decorative Circles (match React) -->
    <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -z-20" aria-hidden="true" />
    <div class="absolute -bottom-40 -right-40 w-[28rem] h-[28rem] bg-emerald-500/20 rounded-full blur-3xl -z-20" aria-hidden="true" />

    <div class="relative z-10 max-w-3xl mx-auto">
      <h1 class="text-5xl sm:text-6xl font-extrabold tracking-tight text-white">
        <span class="text-blue-400">Ticket</span>Track
      </h1>
      <p class="mt-6 text-lg sm:text-xl leading-8 text-gray-300">
        A simple, multi-framework ticket manager. Create, track, and resolve issues consistently across stacks.
      </p>
      <div class="mt-10 flex items-center justify-center gap-x-4">
        <RouterLink to="/auth/login" class="rounded-md bg-blue-600 px-4 py-2.5 text-base font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors">Login</RouterLink>
        <RouterLink to="/auth/signup" class="text-base font-semibold leading-6 text-gray-300 hover:text-white transition-colors">Get Started →</RouterLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Scoped styles will override the global tailwind.css for the wave effect */
.wave-background {
  /* Using global wave-background class for consistency */
}
</style>
