
<script setup>
import { useAuth } from '../composables/useAuth';
const { user } = useAuth();

// Utility class for the decorative card style
const cardClasses = "bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700/50";
</script>

<template>
  <div class="space-y-8">
    <h1 class="text-4xl font-extrabold text-white">
      Welcome Back, {{ user?.email }}!
    </h1>
    <p class="text-gray-400">
      This is your central hub for managing all tickets. (Vue Version)
    </p>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div :class="cardClasses">
        <p class="text-sm font-medium text-gray-400">Total Open Tickets</p>
        <p class="mt-1 text-5xl font-bold text-green-400">12</p>
      </div>
      <div :class="cardClasses">
        <p class="text-sm font-medium text-gray-400">In Progress</p>
        <p class="mt-1 text-5xl font-bold text-yellow-400">5</p>
      </div>
      <div :class="cardClasses">
        <p class="text-sm font-medium text-gray-400">Closed This Week</p>
        <p class="mt-1 text-5xl font-bold text-gray-400">7</p>
      </div>
    </div>

    <!-- Quick Actions Card -->
    <div :class="cardClasses">
      <h2 class="text-2xl font-semibold text-white mb-4">Quick Actions</h2>
      <RouterLink 
        to="/tickets"
        class="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
      >
        View All Tickets
      </RouterLink>
    </div>
  </div>
</template>
