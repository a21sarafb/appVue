<script setup lang="ts">
  import { computed } from 'vue'
  import { useRoute, RouterLink } from 'vue-router'
  import { useAuthStore } from '@/stores/auth.store'
  import { useAuth } from '@/composables/useAuth'

  interface Props {
    collapsed: boolean
    mobileOpen: boolean
  }

  interface Emits {
    (e: 'toggle-collapse'): void
    (e: 'close-mobile'): void
  }

  const props = defineProps<Props>()
  defineEmits<Emits>()

  const route = useRoute()
  const authStore = useAuthStore()
  const { logout } = useAuth()

  const navItems = [
    { name: 'Dashboard', to: '/dashboard', icon: 'grid' },
    { name: 'Projects', to: '/projects', icon: 'folder' },
    { name: 'Tasks', to: '/tasks', icon: 'check-square' },
  ]

  const secondaryItems = [
    { name: 'Profile', to: '/profile', icon: 'user' },
    { name: 'Settings', to: '/settings', icon: 'settings' },
  ]

  const isActive = (path: string) => {
    if (path === '/dashboard') return route.path === path
    return route.path.startsWith(path)
  }

  const sidebarClass = computed(() => [
    'fixed top-0 left-0 h-full z-40 flex flex-col bg-slate-900 transition-all duration-300',
    props.collapsed ? 'w-[72px]' : 'w-[260px]',
    props.mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
  ])
</script>

<template>
  <aside :class="sidebarClass">
    <!-- Header -->
    <div class="flex items-center h-16 px-4 border-b border-white/5 flex-shrink-0">
      <div class="flex items-center gap-2.5 min-w-0">
        <div
          class="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-primary-500/20"
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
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
        <Transition name="fade-text">
          <span v-if="!collapsed" class="text-white font-semibold tracking-tight truncate"
            >TaskFlow</span
          >
        </Transition>
      </div>
      <button
        v-if="!collapsed"
        class="ml-auto p-1 rounded-md text-slate-500 hover:text-slate-300 transition-colors hidden lg:flex"
        @click="$emit('toggle-collapse')"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path
            d="M5.5 3L2 8l3.5 5M10.5 3L14 8l-3.5 5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            fill="none"
          />
        </svg>
      </button>
      <button
        v-else
        class="ml-auto p-1 rounded-md text-slate-500 hover:text-slate-300 transition-colors hidden lg:flex"
        @click="$emit('toggle-collapse')"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M5.5 3L2 8l3.5 5M10.5 3L14 8l-3.5 5"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
      <!-- Section label -->
      <Transition name="fade-text">
        <p v-if="!collapsed" class="section-label px-3 mb-2">Menu</p>
      </Transition>

      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="sidebar-link group"
        :class="{ active: isActive(item.to) }"
        :title="collapsed ? item.name : undefined"
        @click="$emit('close-mobile')"
      >
        <!-- Icon -->
        <span class="flex-shrink-0">
          <svg
            v-if="item.icon === 'grid'"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          >
            <rect x="1.5" y="1.5" width="6" height="6" rx="1.5" />
            <rect x="10.5" y="1.5" width="6" height="6" rx="1.5" />
            <rect x="1.5" y="10.5" width="6" height="6" rx="1.5" />
            <rect x="10.5" y="10.5" width="6" height="6" rx="1.5" />
          </svg>
          <svg
            v-else-if="item.icon === 'folder'"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path
              d="M2 5.5C2 4.67 2.67 4 3.5 4h3.13c.35 0 .68.13.93.37l1.5 1.5H15.5c.83 0 1.5.67 1.5 1.5v7c0 .83-.67 1.5-1.5 1.5h-12C2.67 15.87 2 15.2 2 14.37V5.5z"
            />
          </svg>
          <svg
            v-else-if="item.icon === 'check-square'"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect x="2" y="2" width="14" height="14" rx="2" />
            <path d="M6 9l2 2 4-4" />
          </svg>
        </span>
        <!-- Label -->
        <Transition name="fade-text">
          <span v-if="!collapsed" class="truncate">{{ item.name }}</span>
        </Transition>
      </RouterLink>

      <div class="my-3 border-t border-white/5" />

      <Transition name="fade-text">
        <p v-if="!collapsed" class="section-label px-3 mb-2">Account</p>
      </Transition>

      <RouterLink
        v-for="item in secondaryItems"
        :key="item.to"
        :to="item.to"
        class="sidebar-link"
        :class="{ active: isActive(item.to) }"
        :title="collapsed ? item.name : undefined"
        @click="$emit('close-mobile')"
      >
        <span class="flex-shrink-0">
          <svg
            v-if="item.icon === 'user'"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="9" cy="6" r="3" />
            <path d="M2 16c0-3.31 3.13-6 7-6s7 2.69 7 6" />
          </svg>
          <svg
            v-else-if="item.icon === 'settings'"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="9" cy="9" r="2.5" />
            <path
              d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.11 3.11l1.41 1.41M13.48 13.48l1.41 1.41M3.11 14.89l1.41-1.41M13.48 4.52l1.41-1.41"
            />
          </svg>
        </span>
        <Transition name="fade-text">
          <span v-if="!collapsed" class="truncate">{{ item.name }}</span>
        </Transition>
      </RouterLink>
    </nav>

    <!-- User footer -->
    <div class="flex-shrink-0 border-t border-white/5 p-3">
      <div
        v-if="authStore.user"
        class="flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/5 cursor-pointer group"
        @click="$emit('close-mobile')"
      >
        <div
          class="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-semibold text-white flex-shrink-0"
        >
          {{ authStore.userInitials }}
        </div>
        <Transition name="fade-text">
          <div v-if="!collapsed" class="min-w-0 flex-1">
            <p class="text-sm font-medium text-white truncate leading-tight">
              {{ authStore.user.name }}
            </p>
            <p class="text-xs text-slate-500 truncate">{{ authStore.user.jobTitle }}</p>
          </div>
        </Transition>
        <Transition name="fade-text">
          <button
            v-if="!collapsed"
            class="p-1 rounded text-slate-500 hover:text-red-400 transition-colors flex-shrink-0"
            title="Log out"
            @click.stop="logout()"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            >
              <path d="M5 2H2.5A1.5 1.5 0 001 3.5v7A1.5 1.5 0 002.5 12H5M9.5 10l3-3-3-3M13 7H5" />
            </svg>
          </button>
        </Transition>
      </div>
    </div>
  </aside>
</template>

<style scoped>
  .fade-text-enter-active,
  .fade-text-leave-active {
    transition:
      opacity 0.15s,
      width 0.15s;
    overflow: hidden;
    white-space: nowrap;
  }
  .fade-text-enter-from,
  .fade-text-leave-to {
    opacity: 0;
    width: 0;
  }
</style>
