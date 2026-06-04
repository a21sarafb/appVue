<script setup lang="ts">
  import { useRouter } from 'vue-router'
  const router = useRouter()
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex items-center justify-center p-6">
    <div class="text-center">
      <h1 class="text-8xl font-bold text-slate-200 mb-4">404</h1>
      <h2 class="text-2xl font-semibold text-slate-700 mb-2">Page not found</h2>
      <p class="text-slate-500 mb-8">The page you're looking for doesn't exist.</p>
      <button
        class="px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors"
        @click="router.push('/')"
      >
        Go Home
      </button>
    </div>
  </div>
</template>
