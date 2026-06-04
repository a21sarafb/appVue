<script setup lang="ts">
  import { computed } from 'vue'
  import { useRoute } from 'vue-router'
  import { useAuthStore } from '@/stores/auth.store'

  interface Emits {
    (e: 'open-mobile-menu'): void
  }

  defineEmits<Emits>()

  const route = useRoute()
  const authStore = useAuthStore()

  const pageTitle = computed(() => (route.meta.breadcrumb as string | undefined) ?? 'TaskFlow')
</script>

<template>
  <header
    class="h-16 flex items-center gap-4 px-6 bg-white border-b border-slate-100 flex-shrink-0"
  >
    <!-- Mobile menu button -->
    <button
      class="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors lg:hidden"
      @click="$emit('open-mobile-menu')"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
      >
        <path d="M2 5h16M2 10h16M2 15h16" />
      </svg>
    </button>

    <!-- Page title -->
    <h1 class="text-base font-semibold text-slate-800 flex-1">{{ pageTitle }}</h1>

    <!-- Right side -->
    <div class="flex items-center gap-2">
      <!-- Notifications indicator -->
      <button
        class="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors relative"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
        >
          <path d="M9 1.5C6.5 1.5 4.5 3.5 4.5 6v3L3 11.5h12L13.5 9V6C13.5 3.5 11.5 1.5 9 1.5z" />
          <path d="M7.5 14.5a1.5 1.5 0 003 0" />
        </svg>
      </button>

      <!-- User avatar -->
      <div
        v-if="authStore.user"
        class="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-semibold text-white cursor-pointer"
        :title="authStore.user.name"
      >
        {{ authStore.userInitials }}
      </div>
    </div>
  </header>
</template>
