<script setup lang="ts">
  import { reactive, watch } from 'vue'
  import { useAuth } from '@/composables/useAuth'
  import UserProfileCard from '@/components/ui/UserProfileCard.vue'
  import BaseInput from '@/components/ui/BaseInput.vue'
  import BaseButton from '@/components/ui/BaseButton.vue'
  import BaseCard from '@/components/ui/BaseCard.vue'

  const { user, isLoading, updateProfile } = useAuth()

  const form = reactive({
    name: '',
    jobTitle: '',
    department: '',
  })

  watch(
    user,
    (u) => {
      if (u) {
        form.name = u.name
        form.jobTitle = u.jobTitle
        form.department = u.department
      }
    },
    { immediate: true }
  )

  async function handleSave(): Promise<void> {
    await updateProfile({
      name: form.name,
      jobTitle: form.jobTitle,
      department: form.department,
    })
  }
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="page-title">Profile</h1>
      <p class="text-sm text-slate-500 mt-1">Manage your personal information</p>
    </div>

    <div v-if="user" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Profile card -->
      <div class="lg:col-span-1">
        <UserProfileCard :user="user" />
      </div>

      <!-- Edit form -->
      <div class="lg:col-span-2">
        <BaseCard>
          <h2 class="text-base font-semibold text-slate-800 mb-5">Edit Information</h2>
          <div class="space-y-4">
            <BaseInput v-model="form.name" label="Full Name" placeholder="Alex Rivera" />
            <BaseInput v-model="form.jobTitle" label="Job Title" placeholder="Engineering Lead" />
            <BaseInput v-model="form.department" label="Department" placeholder="Engineering" />
            <div class="pt-2">
              <BaseButton :loading="isLoading" @click="handleSave">Save Changes</BaseButton>
            </div>
          </div>
        </BaseCard>

        <!-- Preferences summary -->
        <BaseCard class="mt-4">
          <h2 class="text-base font-semibold text-slate-800 mb-4">Preferences</h2>
          <dl class="space-y-3 text-sm">
            <div class="flex justify-between">
              <dt class="text-slate-500">Theme</dt>
              <dd class="font-medium text-slate-700 capitalize">{{ user.preferences.theme }}</dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Notifications</dt>
              <dd class="font-medium text-slate-700">
                {{ user.preferences.notifications ? 'Enabled' : 'Disabled' }}
              </dd>
            </div>
            <div class="flex justify-between">
              <dt class="text-slate-500">Default view</dt>
              <dd class="font-medium text-slate-700 capitalize">
                {{ user.preferences.defaultView }}
              </dd>
            </div>
          </dl>
        </BaseCard>
      </div>
    </div>
  </div>
</template>
