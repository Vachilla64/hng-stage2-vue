
<template>
  <footer class="mt-12 py-6 border-t border-gray-700/50 text-sm text-gray-400">
    <div class="flex flex-col sm:flex-row items-center justify-between gap-3">
      <div class="text-center sm:text-left">
        <p>&copy; {{ new Date().getFullYear() }} TicketTrack. All rights reserved.</p>
        <p class="text-xs sm:text-sm mt-1">Vue Version | A Multi-Framework Demo Project</p>
      </div>
      <nav class="flex items-center gap-4">
        <a href="#" class="hover:text-white transition-colors">Privacy</a>
        <a href="#" class="hover:text-white transition-colors">Terms</a>
        <a href="#" class="hover:text-white transition-colors">Support</a>
      </nav>
    </div>
  </footer>

</template>
