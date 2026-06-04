<script setup lang="ts">
  import type { ActivityItem } from '@/types'
  import { MOCK_USERS } from '@/utils/mock-data'
  import { formatRelativeTime } from '@/utils/date.utils'

  interface Props {
    activities: ActivityItem[]
  }

  defineProps<Props>()

  function getUserName(userId: string): string {
    return MOCK_USERS.find((u) => u.id === userId)?.name ?? 'Unknown'
  }

  function getUserInitials(userId: string): string {
    const name = getUserName(userId)
    const parts = name.trim().split(' ')
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  }
</script>

<template>
  <div class="bg-white rounded-xl border border-slate-100 shadow-card p-5">
    <h3 class="text-sm font-semibold text-slate-700 mb-4">Recent Activity</h3>
    <div v-if="activities.length === 0" class="text-sm text-slate-400 text-center py-6">
      No activity yet.
    </div>
    <ul v-else class="space-y-3">
      <li v-for="item in activities" :key="item.id" class="flex items-start gap-3">
        <div
          class="w-7 h-7 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
        >
          {{ getUserInitials(item.userId) }}
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm text-slate-700 leading-snug">
            <span class="font-medium">{{ getUserName(item.userId) }}</span>
            {{ ' ' }}{{ item.description }}:
            <span class="font-medium">{{ item.entityTitle }}</span>
          </p>
          <p class="text-xs text-slate-400 mt-0.5">{{ formatRelativeTime(item.createdAt) }}</p>
        </div>
      </li>
    </ul>
  </div>
</template>
