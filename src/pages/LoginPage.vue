
<script setup>
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import AuthForm from '../components/AuthForm.vue';
import { useAuth } from '../composables/useAuth';

const { login } = useAuth();
const router = useRouter();
const isLoading = ref(false);
const authError = ref('');

const handleSubmit = ({ email, password }) => {
  isLoading.value = true;
  // Simulate API call delay
  setTimeout(() => {
    const ok = login(email, password);
    if (ok) {
      authError.value = '';
      router.push({ name: 'Dashboard' });
    } else {
      authError.value = 'Invalid credentials. Use user@test.com / password123';
    }
    isLoading.value = false;
  }, 1000);
};
</script>

<template>
  <AuthForm 
    type="login"
    :on-submit="handleSubmit"
    :is-loading="isLoading"
    button-text="Sign In to Dashboard"
  />
  <p v-if="authError" class="mt-3 text-center text-sm text-red-400">{{ authError }}</p>
  <p class="mt-4 text-center text-sm text-gray-400">
    Don't have an account?
    <RouterLink to="/auth/signup" class="font-medium text-pink-500 hover:text-blue-300">
      Sign up
    </RouterLink>
  </p>
</template>
