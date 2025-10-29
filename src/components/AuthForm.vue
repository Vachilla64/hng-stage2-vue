
<script setup>
import { ref, watch, computed } from 'vue';

const props = defineProps({
  type: {
    type: String,
    default: 'login' // 'login' or 'signup'
  },
  onSubmit: {
    type: Function,
    required: true
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  buttonText: {
    type: String,
    required: true
  }
});

const email = ref('');
const password = ref('');
const errors = ref({});

// Real-time validation logic
const validateForm = () => {
  const newErrors = {};

  // Email Validation
  if (!email.value.trim()) {
    newErrors.email = 'Email is required.';
  } else if (!/\S+@\S+\.\S+/.test(email.value)) {
    newErrors.email = 'Email address is invalid.';
  }

  // Password Validation
  if (!password.value) {
    newErrors.password = 'Password is required.';
  } else if (password.value.length < 6) {
    newErrors.password = 'Password must be at least 6 characters.';
  }

  // Signup specific validation (if needed)
  if (props.type === 'signup') {
    // Add more signup-specific rules here if needed
  }

  errors.value = newErrors;
};

// Watchers for real-time validation
watch([email, password], validateForm, { immediate: true });

const isFormValid = computed(() => {
  return Object.keys(errors.value).length === 0 && email.value.trim() && password.value;
});

const handleSubmit = (e) => {
  e.preventDefault();
  validateForm(); // Final check
  if (isFormValid.value) {
    props.onSubmit({ email: email.value, password: password.value });
  }
};
</script>

<template>
  <form @submit="handleSubmit" class="space-y-6">
    <div>
      <label for="email" class="block text-sm font-medium text-gray-300">
        Email address
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        v-model="email"
        :class="['mt-1 block w-full px-4 py-2 bg-gray-700 border rounded-md shadow-sm placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500 text-white', errors.email ? 'border-red-500' : 'border-gray-600']"
        placeholder="your.email@example.com"
        :aria-invalid="!!errors.email"
        aria-describedby="email-error"
      />
      <p v-if="errors.email" class="text-red-400 text-xs mt-1">{{ errors.email }}</p>
    </div>

    <div>
      <label for="password" class="block text-sm font-medium text-gray-300">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        v-model="password"
        :class="['mt-1 block w-full px-4 py-2 bg-gray-700 border rounded-md shadow-sm placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500 text-white', errors.password ? 'border-red-500' : 'border-gray-600']"
        placeholder="••••••"
        :aria-invalid="!!errors.password"
        aria-describedby="password-error"
      />
      <p v-if="errors.password" class="text-red-400 text-xs mt-1">{{ errors.password }}</p>
    </div>

    <div>
      <button
        type="submit"
        :disabled="!isFormValid || isLoading"
        :class="['w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-colors', isFormValid && !isLoading ? 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500' : 'bg-gray-500 cursor-not-allowed']"
      >
        <span v-if="isLoading" class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
        <span v-else>{{ buttonText }}</span>
      </button>
    </div>
  </form>
</template>
