<script setup lang="ts">
  import type { User } from '@/types'
  import { formatDate } from '@/utils/date.utils'

  interface Props {
    user: User
  }

  defineProps<Props>()
</script>

<template>
  <div
    class="bg-white rounded-xl border border-slate-100 shadow-card p-6 flex flex-col items-center text-center gap-4"
  >
    <div
      class="w-20 h-20 rounded-full bg-primary-600 flex items-center justify-center text-2xl font-bold text-white"
    >
      {{
        user.name
          .split(' ')
          .map((p) => p[0])
          .join('')
          .toUpperCase()
          .slice(0, 2)
      }}
    </div>
    <div>
      <h2 class="text-lg font-semibold text-slate-900">{{ user.name }}</h2>
      <p class="text-sm text-slate-500">{{ user.jobTitle }}</p>
      <p class="text-xs text-slate-400 mt-0.5">{{ user.department }}</p>
    </div>
    <div class="w-full border-t border-slate-100 pt-4 space-y-2 text-sm">
      <div class="flex justify-between">
        <span class="text-slate-500">Email</span>
        <span class="font-medium text-slate-800">{{ user.email }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-500">Role</span>
        <span class="font-medium text-slate-800 capitalize">{{ user.role }}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-500">Member since</span>
        <span class="font-medium text-slate-800">{{ formatDate(user.createdAt) }}</span>
      </div>
    </div>
  </div>
</template>
