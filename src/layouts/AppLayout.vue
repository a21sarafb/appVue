<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { useUiStore } from '@/stores/ui.store'
  import Sidebar from '@/components/layout/Sidebar.vue'
  import Topbar from '@/components/layout/Topbar.vue'

  const uiStore = useUiStore()
  const isMobileMenuOpen = ref(false)

  const mainClass = computed(() => ({
    'ml-[260px]': !uiStore.isSidebarCollapsed,
    'ml-[72px]': uiStore.isSidebarCollapsed,
  }))
</script>

<template>
  <div class="flex h-screen bg-slate-50 overflow-hidden">
    <!-- Sidebar -->
    <Sidebar
      :collapsed="uiStore.isSidebarCollapsed"
      :mobile-open="isMobileMenuOpen"
      @toggle-collapse="uiStore.collapseSidebar()"
      @close-mobile="isMobileMenuOpen = false"
    />

    <!-- Mobile overlay -->
    <Transition name="fade">
      <div
        v-if="isMobileMenuOpen"
        class="fixed inset-0 z-30 bg-black/50 lg:hidden"
        @click="isMobileMenuOpen = false"
      />
    </Transition>

    <!-- Main content -->
    <div class="flex flex-col flex-1 min-w-0 transition-all duration-300" :class="mainClass">
      <Topbar @open-mobile-menu="isMobileMenuOpen = true" />

      <main class="flex-1 overflow-y-auto">
        <div class="px-6 py-6 max-w-[1600px] mx-auto">
          <RouterView />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.2s;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
</style>
