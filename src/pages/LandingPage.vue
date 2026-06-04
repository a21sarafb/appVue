<script setup lang="ts">
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth.store'

  const router = useRouter()
  const authStore = useAuthStore()

  function goToApp(): void {
    if (authStore.isAuthenticated) {
      router.push('/dashboard')
    } else {
      router.push('/login')
    }
  }
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 flex flex-col items-center justify-center p-6 text-center"
  >
    <div
      class="absolute inset-0 opacity-10"
      style="
        background-image: radial-gradient(
          circle at 1px 1px,
          rgba(255, 255, 255, 0.15) 1px,
          transparent 0
        );
        background-size: 32px 32px;
      "
    />

    <div class="relative z-10 max-w-2xl">
      <div class="flex items-center justify-center gap-3 mb-10">
        <div
          class="w-12 h-12 rounded-xl bg-primary-500 flex items-center justify-center shadow-lg shadow-primary-500/30"
        >
          <svg width="24" height="24" viewBox="0 0 20 20" fill="none">
            <path
              d="M3 5h14M3 10h9M3 15h6"
              stroke="white"
              stroke-width="2"
              stroke-linecap="round"
            />
            <circle cx="16" cy="13" r="3" fill="white" />
            <path
              d="M14.8 13l.8.8 1.6-1.6"
              stroke="#4f46e5"
              stroke-width="1.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <span class="text-2xl font-bold text-white tracking-tight">TaskFlow</span>
      </div>

      <h1 class="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
        Manage projects &amp;<br />tasks with clarity
      </h1>
      <p class="text-lg text-slate-400 mb-10 leading-relaxed">
        A modern project management SaaS built with Vue 3, TypeScript, and Pinia. Beautifully
        designed for teams that ship.
      </p>

      <div class="flex flex-wrap gap-4 justify-center">
        <button
          class="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-primary-500/25"
          @click="goToApp"
        >
          Get Started
        </button>
        <button
          class="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition-colors border border-white/20"
          @click="router.push('/login')"
        >
          Sign In
        </button>
      </div>

      <div class="grid grid-cols-3 gap-6 mt-16 text-left">
        <div class="bg-white/5 rounded-xl p-5 border border-white/10">
          <div class="text-2xl font-bold text-primary-400 mb-1">5+</div>
          <p class="text-sm text-slate-400">Sample projects ready to explore</p>
        </div>
        <div class="bg-white/5 rounded-xl p-5 border border-white/10">
          <div class="text-2xl font-bold text-primary-400 mb-1">13+</div>
          <p class="text-sm text-slate-400">Pre-loaded tasks across projects</p>
        </div>
        <div class="bg-white/5 rounded-xl p-5 border border-white/10">
          <div class="text-2xl font-bold text-primary-400 mb-1">Vue 3</div>
          <p class="text-sm text-slate-400">Built with Composition API & Pinia</p>
        </div>
      </div>
    </div>
  </div>
</template>
