<script setup lang="ts">
  import { computed, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import { useAuthStore } from '@/stores/auth.store'
  import { useUiStore } from '@/stores/ui.store'
  import AppLayout from '@/layouts/AppLayout.vue'
  import AuthLayout from '@/layouts/AuthLayout.vue'
  import NotificationsContainer from '@/components/ui/NotificationsContainer.vue'

  const route = useRoute()
  const authStore = useAuthStore()
  const uiStore = useUiStore()

  const layout = computed(() => route.meta.layout ?? 'blank')

  onMounted(async () => {
    await authStore.fetchCurrentUser()
  })
</script>

<template>
  <div class="min-h-screen">
    <!-- Notifications overlay -->
    <NotificationsContainer
      :notifications="uiStore.notifications"
      @dismiss="uiStore.removeNotification"
    />

    <!-- Layout switcher -->
    <AppLayout v-if="layout === 'app'">
      <RouterView />
    </AppLayout>

    <AuthLayout v-else-if="layout === 'auth'">
      <RouterView />
    </AuthLayout>

    <RouterView v-else />
  </div>
</template>
