<script setup lang="ts">
  import type { Task } from '@/types'
  import { Priority, TaskStatus } from '@/types'
  import BaseBadge from '@/components/ui/BaseBadge.vue'
  import { formatDate, isOverdue, isDueSoon } from '@/utils/date.utils'

  interface Props {
    task: Task
  }

  interface Emits {
    (e: 'edit', task: Task): void
    (e: 'delete', id: string): void
    (e: 'status-change', id: string, status: TaskStatus): void
  }

  defineProps<Props>()
  defineEmits<Emits>()

  const priorityVariant: Record<Priority, string> = {
    [Priority.LOW]: 'default',
    [Priority.MEDIUM]: 'info',
    [Priority.HIGH]: 'warning',
    [Priority.URGENT]: 'danger',
  }

  const statusOptions: { value: TaskStatus; label: string }[] = [
    { value: TaskStatus.TODO, label: 'To Do' },
    { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
    { value: TaskStatus.IN_REVIEW, label: 'In Review' },
    { value: TaskStatus.DONE, label: 'Done' },
    { value: TaskStatus.CANCELLED, label: 'Cancelled' },
  ]
</script>

<template>
  <div
    class="bg-white rounded-xl border border-slate-100 shadow-card p-4 hover:shadow-elevated transition-shadow duration-200"
  >
    <!-- Header -->
    <div class="flex items-start justify-between gap-2 mb-3">
      <h4 class="text-sm font-semibold text-slate-900 leading-snug">{{ task.title }}</h4>
      <div class="flex gap-1 flex-shrink-0">
        <button
          class="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          @click.stop="$emit('edit', task)"
        >
          <svg
            width="13"
            height="13"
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
          class="p-1 rounded text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
          @click.stop="$emit('delete', task.id)"
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          >
            <path d="M2 3.5h10M5 3.5V2h4v1.5M3 3.5l.7 8.5h6.6l.7-8.5" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Description -->
    <p v-if="task.description" class="text-xs text-slate-500 mb-3 truncate-2 leading-relaxed">
      {{ task.description }}
    </p>

    <!-- Tags + Priority -->
    <div class="flex flex-wrap gap-1.5 mb-3">
      <BaseBadge :variant="priorityVariant[task.priority] as any" size="sm">{{
        task.priority
      }}</BaseBadge>
      <BaseBadge v-for="tag in task.tags.slice(0, 2)" :key="tag" size="sm">{{ tag }}</BaseBadge>
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-between">
      <!-- Status selector -->
      <select
        :value="task.status"
        class="text-xs border border-slate-200 rounded-lg px-2 py-1 text-slate-600 focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
        @change="
          $emit('status-change', task.id, ($event.target as HTMLSelectElement).value as TaskStatus)
        "
      >
        <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>

      <!-- Due date -->
      <span
        v-if="task.dueDate"
        class="text-xs"
        :class="
          isOverdue(task.dueDate) && task.status !== TaskStatus.DONE
            ? 'text-red-500 font-medium'
            : isDueSoon(task.dueDate)
              ? 'text-amber-500'
              : 'text-slate-400'
        "
      >
        {{ formatDate(task.dueDate) }}
      </span>
    </div>
  </div>
</template>
