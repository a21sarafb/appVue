<script setup lang="ts">
  import { reactive } from 'vue'
  import { useAuth } from '@/composables/useAuth'
  import BaseButton from '@/components/ui/BaseButton.vue'

  const { login, isLoading } = useAuth()

  const form = reactive({ email: '', password: '' })
  const error = reactive({ email: '', password: '' })

  async function handleSubmit(): Promise<void> {
    error.email = ''
    error.password = ''
    if (!form.email) {
      error.email = 'Email is required'
      return
    }
    if (!form.password) {
      error.password = 'Password is required'
      return
    }
    try {
      await login({ email: form.email, password: form.password })
    } catch {
      // error handled in composable
    }
  }

  function fillDemo(email: string): void {
    form.email = email
    form.password = 'password123'
  }
</script>

<template>
  <div class="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-8 shadow-2xl">
    <div class="mb-8 text-center">
      <h2 class="text-2xl font-bold text-white">Welcome back</h2>
      <p class="text-slate-400 mt-1.5 text-sm">Sign in to your account to continue</p>
    </div>

    <div class="space-y-4">
      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium text-slate-300">Email</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="you@example.com"
          class="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
          @keyup.enter="handleSubmit"
        />
        <p v-if="error.email" class="text-xs text-red-400">{{ error.email }}</p>
      </div>

      <div class="flex flex-col gap-1.5">
        <label class="text-sm font-medium text-slate-300">Password</label>
        <input
          v-model="form.password"
          type="password"
          placeholder="••••••••"
          class="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors"
          @keyup.enter="handleSubmit"
        />
        <p v-if="error.password" class="text-xs text-red-400">{{ error.password }}</p>
      </div>

      <BaseButton class="w-full justify-center" :loading="isLoading" @click="handleSubmit">
        Sign In
      </BaseButton>
    </div>

    <!-- Demo credentials -->
    <div class="mt-8 pt-6 border-t border-white/10">
      <p class="text-xs text-slate-500 text-center mb-3">Demo accounts</p>
      <div class="space-y-2">
        <button
          v-for="acc in [
            { label: 'Admin — Alex Rivera', email: 'admin@demo.com' },
            { label: 'Manager — Jordan Kim', email: 'jordan@demo.com' },
            { label: 'Developer — Sam Torres', email: 'sam@demo.com' },
          ]"
          :key="acc.email"
          class="w-full text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs text-slate-400 hover:text-slate-200"
          @click="fillDemo(acc.email)"
        >
          {{ acc.label }}
        </button>
      </div>
      <p class="text-xs text-slate-600 text-center mt-2">
        password: <span class="text-slate-500">password123</span>
      </p>
    </div>
  </div>
</template>
