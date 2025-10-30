
<script setup>
import { ref, computed, onMounted } from 'vue';
import { createTicket, deleteTicket, listTickets, TicketStatuses, updateTicket } from '../services/MockTicketService';

const tickets = ref([]);
const form = ref({ title: '', description: '', status: 'open' });
const errors = ref({});
const editingId = ref(null);
const editingValues = ref({ title: '', description: '', status: 'open' });

onMounted(() => {
  tickets.value = listTickets();
});

const stats = computed(() => ({
  open: tickets.value.filter(t => t.status === 'open').length,
  in_progress: tickets.value.filter(t => t.status === 'in_progress').length,
  closed: tickets.value.filter(t => t.status === 'closed').length,
}));

const cardClasses = 'bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700/50';

const statusBadge = (status) => ({
  open: 'bg-green-500/20 text-green-300 border-green-500/40',
  in_progress: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
  closed: 'bg-gray-500/20 text-gray-300 border-gray-500/40',
}[status]);

const handleCreate = (e) => {
  e.preventDefault();
  const res = createTicket(form.value);
  if (!res.ok) {
    errors.value = res.errors;
    return;
  }
  tickets.value = listTickets();
  form.value = { title: '', description: '', status: 'open' };
  errors.value = {};
};

const startEdit = (t) => {
  editingId.value = t.id;
  editingValues.value = { title: t.title, description: t.description, status: t.status };
};

const cancelEdit = () => {
  editingId.value = null;
  editingValues.value = { title: '', description: '', status: 'open' };
};

const saveEdit = (id) => {
  const res = updateTicket(id, editingValues.value);
  if (!res.ok) return;
  tickets.value = listTickets();
  cancelEdit();
};

const remove = (id) => {
  deleteTicket(id);
  tickets.value = listTickets();
};
</script>

<template>
  <div class="space-y-10">
    <div class="flex items-end justify-between gap-6 flex-wrap">
      <div>
        <h1 class="text-3xl font-bold">Ticket Management</h1>
        <p class="text-gray-400 mt-1">Create, update, and track tickets.</p>
      </div>
      <div class="grid grid-cols-3 gap-3 min-w-[280px]">
        <div :class="[cardClasses, 'py-3 px-4']">
          <p class="text-xs text-gray-400">Open</p>
          <p class="text-2xl font-bold text-green-400">{{ stats.open }}</p>
        </div>
        <div :class="[cardClasses, 'py-3 px-4']">
          <p class="text-xs text-gray-400">In Progress</p>
          <p class="text-2xl font-bold text-yellow-400">{{ stats.in_progress }}</p>
        </div>
        <div :class="[cardClasses, 'py-3 px-4']">
          <p class="text-xs text-gray-400">Closed</p>
          <p class="text-2xl font-bold text-gray-400">{{ stats.closed }}</p>
        </div>
      </div>
    </div>

    <div :class="cardClasses">
      <h2 class="text-xl font-semibold mb-4">Create Ticket</h2>
      <form @submit="handleCreate" class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm text-gray-300">Title</label>
          <input v-model="form.title" :class="['mt-1 w-full px-3 py-2 rounded-md bg-gray-700 border text-white', errors.title ? 'border-red-500' : 'border-gray-600']" placeholder="Short summary" />
          <p v-if="errors.title" class="text-red-400 text-xs mt-1">{{ errors.title }}</p>
        </div>
        <div>
          <label class="block text-sm text-gray-300">Status</label>
          <select v-model="form.status" :class="['mt-1 w-full px-3 py-2 rounded-md bg-gray-700 border text-white', errors.status ? 'border-red-500' : 'border-gray-600']">
            <option v-for="s in TicketStatuses" :key="s" :value="s">{{ s }}</option>
          </select>
          <p v-if="errors.status" class="text-red-400 text-xs mt-1">{{ errors.status }}</p>
        </div>
        <div class="md:col-span-3">
          <label class="block text-sm text-gray-300">Description</label>
          <textarea v-model="form.description" class="mt-1 w-full px-3 py-2 rounded-md bg-gray-700 border border-gray-600 text-white" rows="3" placeholder="Additional details (optional)"></textarea>
        </div>
        <div class="md:col-span-3 flex justify-end">
          <button class="rounded-md bg-pink-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-pink-500 transition-colors">Create</button>
        </div>
      </form>
    </div>

    <div :class="cardClasses">
      <h2 class="text-xl font-semibold mb-4">Tickets</h2>
      <p v-if="tickets.length === 0" class="text-gray-400">No tickets yet. Create one above.</p>
      <ul v-else class="divide-y divide-gray-700/50">
        <li v-for="t in tickets" :key="t.id" class="py-4">
          <div v-if="editingId === t.id" class="grid grid-cols-1 md:grid-cols-4 gap-3 items-start">
            <input v-model="editingValues.title" class="w-full px-3 py-2 rounded-md bg-gray-700 border border-gray-600 text-white" />
            <select v-model="editingValues.status" class="w-full px-3 py-2 rounded-md bg-gray-700 border border-gray-600 text-white">
              <option v-for="s in TicketStatuses" :key="s" :value="s">{{ s }}</option>
            </select>
            <textarea v-model="editingValues.description" class="md:col-span-1 w-full px-3 py-2 rounded-md bg-gray-700 border border-gray-600 text-white" rows="2"></textarea>
            <div class="flex gap-2 justify-end">
              <button @click="saveEdit(t.id)" class="rounded-md bg-green-600 px-3 py-1.5 text-white text-sm">Save</button>
              <button @click="cancelEdit()" class="rounded-md bg-gray-600 px-3 py-1.5 text-white text-sm">Cancel</button>
            </div>
          </div>
          <div v-else class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <div class="flex items-center gap-3">
                <h3 class="text-lg font-semibold">{{ t.title }}</h3>
                <span :class="['inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border', statusBadge(t.status)]">{{ t.status }}</span>
              </div>
              <p class="text-gray-400 text-sm mt-1">{{ t.description || 'No description' }}</p>
              <p class="text-gray-500 text-xs mt-1">Created {{ new Date(t.createdAt).toLocaleString() }}</p>
            </div>
            <div class="flex gap-2">
              <button @click="startEdit(t)" class="rounded-md bg-pink-500 px-3 py-1.5 text-white text-sm">Edit</button>
              <button @click="remove(t.id)" class="rounded-md bg-red-600 px-3 py-1.5 text-white text-sm">Delete</button>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
