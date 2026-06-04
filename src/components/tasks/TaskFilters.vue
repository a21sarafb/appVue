<script setup lang="ts">
  import { computed } from 'vue'
  import type { Project, TaskFiltersState } from '@/types'
  import { TaskStatus, Priority } from '@/types'
  import BaseSelect from '@/components/ui/BaseSelect.vue'
  import BaseInput from '@/components/ui/BaseInput.vue'
  import BaseButton from '@/components/ui/BaseButton.vue'

  interface Props {
    filters: TaskFiltersState
    projects?: Project[]
  }

  interface Emits {
    (e: 'update', filters: Partial<TaskFiltersState>): void
    (e: 'clear'): void
  }

  const props = defineProps<Props>()
  const emit = defineEmits<Emits>()

  const statusOptions = [
    { value: '', label: 'All statuses' },
    { value: TaskStatus.TODO, label: 'To Do' },
    { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
    { value: TaskStatus.IN_REVIEW, label: 'In Review' },
    { value: TaskStatus.DONE, label: 'Done' },
  ]

  const priorityOptions = [
    { value: '', label: 'All priorities' },
    { value: Priority.LOW, label: 'Low' },
    { value: Priority.MEDIUM, label: 'Medium' },
    { value: Priority.HIGH, label: 'High' },
    { value: Priority.URGENT, label: 'Urgent' },
  ]

  const projectOptions = computed(() => [
    { value: '', label: 'All projects' },
    ...(props.projects ?? []).map((p) => ({ value: p.id, label: p.name })),
  ])

  const hasActiveFilters = computed(
    () =>
      !!(
        props.filters.search ||
        props.filters.status ||
        props.filters.priority ||
        props.filters.projectId
      )
  )
</script>

<template>
  <div class="flex flex-wrap gap-3 items-end">
    <div class="flex-1 min-w-48">
      <BaseInput
        :model-value="filters.search"
        placeholder="Search tasks..."
        @update:model-value="emit('update', { search: $event as string })"
      />
    </div>
    <div class="w-40">
      <BaseSelect
        :model-value="filters.status"
        :options="statusOptions"
        @update:model-value="emit('update', { status: $event as TaskStatus | '' })"
      />
    </div>
    <div class="w-40">
      <BaseSelect
        :model-value="filters.priority"
        :options="priorityOptions"
        @update:model-value="emit('update', { priority: $event as Priority | '' })"
      />
    </div>
    <div class="w-48">
      <BaseSelect
        :model-value="filters.projectId"
        :options="projectOptions"
        @update:model-value="emit('update', { projectId: $event as string })"
      />
    </div>
    <BaseButton v-if="hasActiveFilters" variant="ghost" size="sm" @click="emit('clear')">
      Clear filters
    </BaseButton>
  </div>
</template>
