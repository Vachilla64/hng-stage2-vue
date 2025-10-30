
<script setup>
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import AuthForm from '../components/AuthForm.vue';
import { useAuth } from '../composables/useAuth';

const { signup } = useAuth();
const router = useRouter();
const isLoading = ref(false);

const handleSubmit = ({ email }) => {
  isLoading.value = true;
  // Simulate API call delay
  setTimeout(() => {
    signup(email);
    // Redirect to the dashboard after successful signup
    router.push({ name: 'Dashboard' });
    isLoading.value = false;
  }, 1000);
};
</script>

<template>
  <AuthForm 
    type="signup"
    :on-submit="handleSubmit"
    :is-loading="isLoading"
    button-text="Create Account"
  />
  <p class="mt-4 text-center text-sm text-gray-400">
    Already have an account?
    <RouterLink to="/auth/login" class="font-medium text-pink-500 hover:text-blue-300">
      Log in
    </RouterLink>
  </p>
</template>
