<script setup lang="ts">
  import { reactive, watch } from 'vue'
  import { useAuth } from '@/composables/useAuth'
  import BaseCard from '@/components/ui/BaseCard.vue'
  import BaseButton from '@/components/ui/BaseButton.vue'
  import type { UserPreferences } from '@/types'

  const { user, isLoading, updateProfile } = useAuth()

  const prefs = reactive<UserPreferences>({
    theme: 'light',
    notifications: true,
    emailDigest: false,
    defaultView: 'grid',
  })

  watch(
    user,
    (u) => {
      if (u) Object.assign(prefs, u.preferences)
    },
    { immediate: true }
  )

  async function save(): Promise<void> {
    await updateProfile({ preferences: { ...prefs } })
  }
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="page-title">Settings</h1>
      <p class="text-sm text-slate-500 mt-1">Configure your application preferences</p>
    </div>

    <div class="max-w-2xl space-y-6">
      <BaseCard>
        <h2 class="text-base font-semibold text-slate-800 mb-5">Appearance</h2>
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-slate-700">Theme</p>
              <p class="text-xs text-slate-400">Choose your preferred color scheme</p>
            </div>
            <select
              v-model="prefs.theme"
              class="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </div>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-slate-700">Default view</p>
              <p class="text-xs text-slate-400">Grid or list layout for projects and tasks</p>
            </div>
            <select
              v-model="prefs.defaultView"
              class="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="grid">Grid</option>
              <option value="list">List</option>
            </select>
          </div>
        </div>
      </BaseCard>

      <BaseCard>
        <h2 class="text-base font-semibold text-slate-800 mb-5">Notifications</h2>
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-slate-700">Push notifications</p>
              <p class="text-xs text-slate-400">Receive in-app notifications</p>
            </div>
            <button
              class="relative inline-flex h-5 w-9 rounded-full transition-colors"
              :class="prefs.notifications ? 'bg-primary-600' : 'bg-slate-200'"
              @click="prefs.notifications = !prefs.notifications"
            >
              <span
                class="inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform mt-0.5"
                :class="prefs.notifications ? 'translate-x-4.5 ml-0.5' : 'translate-x-0.5'"
              />
            </button>
          </div>
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-slate-700">Email digest</p>
              <p class="text-xs text-slate-400">Weekly summary emails</p>
            </div>
            <button
              class="relative inline-flex h-5 w-9 rounded-full transition-colors"
              :class="prefs.emailDigest ? 'bg-primary-600' : 'bg-slate-200'"
              @click="prefs.emailDigest = !prefs.emailDigest"
            >
              <span
                class="inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform mt-0.5"
                :class="prefs.emailDigest ? 'translate-x-4.5 ml-0.5' : 'translate-x-0.5'"
              />
            </button>
          </div>
        </div>
      </BaseCard>

      <div>
        <BaseButton :loading="isLoading" @click="save">Save Settings</BaseButton>
      </div>
    </div>
  </div>
</template>
