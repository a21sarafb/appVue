<script setup lang="ts">
  import type { Project } from '@/types'
  import { ProjectStatus, Priority } from '@/types'
  import BaseBadge from '@/components/ui/BaseBadge.vue'
  import { formatDate } from '@/utils/date.utils'

  interface Props {
    project: Project
  }

  interface Emits {
    (e: 'edit', project: Project): void
    (e: 'delete', id: string): void
    (e: 'view', id: string): void
  }

  defineProps<Props>()
  defineEmits<Emits>()

  const statusVariant: Record<ProjectStatus, string> = {
    [ProjectStatus.ACTIVE]: 'success',
    [ProjectStatus.PLANNING]: 'info',
    [ProjectStatus.ON_HOLD]: 'warning',
    [ProjectStatus.COMPLETED]: 'default',
    [ProjectStatus.CANCELLED]: 'danger',
  }

  const statusLabel: Record<ProjectStatus, string> = {
    [ProjectStatus.ACTIVE]: 'Active',
    [ProjectStatus.PLANNING]: 'Planning',
    [ProjectStatus.ON_HOLD]: 'On Hold',
    [ProjectStatus.COMPLETED]: 'Completed',
    [ProjectStatus.CANCELLED]: 'Cancelled',
  }

  const priorityVariant: Record<Priority, string> = {
    [Priority.LOW]: 'default',
    [Priority.MEDIUM]: 'info',
    [Priority.HIGH]: 'warning',
    [Priority.URGENT]: 'danger',
  }
</script>

<template>
  <div
    class="bg-white rounded-xl border border-slate-100 shadow-card hover:shadow-elevated transition-shadow duration-200 overflow-hidden"
  >
    <!-- Color stripe -->
    <div class="h-1.5 w-full" :style="{ backgroundColor: project.color }" />

    <div class="p-5">
      <!-- Header -->
      <div class="flex items-start justify-between gap-2 mb-3">
        <div class="min-w-0">
          <h3
            class="font-semibold text-slate-900 truncate cursor-pointer hover:text-primary-600 transition-colors"
            @click="$emit('view', project.id)"
          >
            {{ project.name }}
          </h3>
          <p class="text-xs text-slate-500 mt-0.5 truncate-2 leading-relaxed">
            {{ project.description }}
          </p>
        </div>
        <div class="flex-shrink-0 flex gap-1">
          <button
            class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Edit"
            @click.stop="$emit('edit', project)"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
            >
              <path d="M9.5 1.5l3 3L4 13H1v-3L9.5 1.5z" />
            </svg>
          </button>
          <button
            class="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            title="Delete"
            @click.stop="$emit('delete', project.id)"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
            >
              <path d="M2 3.5h10M5 3.5V2h4v1.5M5.5 6v4M8.5 6v4M3 3.5l.7 8.5h6.6l.7-8.5" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Badges -->
      <div class="flex flex-wrap gap-1.5 mb-4">
        <BaseBadge :variant="statusVariant[project.status] as any">{{
          statusLabel[project.status]
        }}</BaseBadge>
        <BaseBadge :variant="priorityVariant[project.priority] as any">{{
          project.priority
        }}</BaseBadge>
        <BaseBadge v-for="tag in project.tags.slice(0, 2)" :key="tag" variant="default">{{
          tag
        }}</BaseBadge>
      </div>

      <!-- Progress -->
      <div class="mb-4">
        <div class="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Progress</span>
          <span class="font-semibold text-slate-700">{{ project.progress }}%</span>
        </div>
        <div class="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            class="h-1.5 rounded-full transition-all duration-500"
            :style="{ width: `${project.progress}%`, backgroundColor: project.color }"
          />
        </div>
      </div>

      <!-- Footer -->
      <div class="flex items-center justify-between text-xs text-slate-500">
        <span>{{ project.completedTaskCount }}/{{ project.taskCount }} tasks</span>
        <span>Due {{ formatDate(project.endDate) }}</span>
      </div>
    </div>
  </div>
</template>
