<script setup lang="ts">
  import { reactive, watch } from 'vue'
  import type { Project, CreateProjectDto } from '@/types'
  import { ProjectStatus, Priority } from '@/types'
  import BaseInput from '@/components/ui/BaseInput.vue'
  import BaseSelect from '@/components/ui/BaseSelect.vue'
  import BaseButton from '@/components/ui/BaseButton.vue'
  import { parseTagsString } from '@/utils/string.utils'

  interface Props {
    project?: Project | null
    loading?: boolean
  }

  interface Emits {
    (e: 'submit', dto: CreateProjectDto): void
    (e: 'cancel'): void
  }

  const props = withDefaults(defineProps<Props>(), {
    project: null,
    loading: false,
  })

  const emit = defineEmits<Emits>()

  const form = reactive({
    name: '',
    description: '',
    status: ProjectStatus.PLANNING as ProjectStatus,
    priority: Priority.MEDIUM as Priority,
    color: '#6366f1',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    tagsString: '',
  })

  const errors = reactive<Record<string, string>>({})

  watch(
    () => props.project,
    (p) => {
      if (p) {
        form.name = p.name
        form.description = p.description
        form.status = p.status
        form.priority = p.priority
        form.color = p.color
        form.startDate = p.startDate
        form.endDate = p.endDate
        form.tagsString = p.tags.join(', ')
      }
    },
    { immediate: true }
  )

  const statusOptions = [
    { value: ProjectStatus.PLANNING, label: 'Planning' },
    { value: ProjectStatus.ACTIVE, label: 'Active' },
    { value: ProjectStatus.ON_HOLD, label: 'On Hold' },
    { value: ProjectStatus.COMPLETED, label: 'Completed' },
    { value: ProjectStatus.CANCELLED, label: 'Cancelled' },
  ]

  const priorityOptions = [
    { value: Priority.LOW, label: 'Low' },
    { value: Priority.MEDIUM, label: 'Medium' },
    { value: Priority.HIGH, label: 'High' },
    { value: Priority.URGENT, label: 'Urgent' },
  ]

  const colorOptions = [
    '#6366f1',
    '#f59e0b',
    '#10b981',
    '#8b5cf6',
    '#ec4899',
    '#ef4444',
    '#3b82f6',
    '#14b8a6',
  ]

  function validate(): boolean {
    Object.keys(errors).forEach((k) => delete errors[k])
    if (!form.name.trim()) errors.name = 'Project name is required'
    if (!form.endDate) errors.endDate = 'End date is required'
    if (form.endDate && form.startDate && form.endDate < form.startDate)
      errors.endDate = 'End date must be after start date'
    return Object.keys(errors).length === 0
  }

  function handleSubmit(): void {
    if (!validate()) return
    const dto: CreateProjectDto = {
      name: form.name.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      color: form.color,
      startDate: form.startDate,
      endDate: form.endDate,
      tags: parseTagsString(form.tagsString),
    }
    emit('submit', dto)
  }
</script>

<template>
  <div class="p-6 space-y-5">
    <BaseInput
      v-model="form.name"
      label="Project Name"
      placeholder="e.g. E-Commerce Platform"
      required
      :error="errors.name"
    />
    <div class="flex flex-col gap-1.5">
      <label class="text-sm font-medium text-slate-700">Description</label>
      <textarea
        v-model="form.description"
        rows="3"
        placeholder="Brief description of the project..."
        class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none hover:border-slate-300"
      />
    </div>

    <div class="grid grid-cols-2 gap-4">
      <BaseSelect v-model="form.status" :options="statusOptions" label="Status" />
      <BaseSelect v-model="form.priority" :options="priorityOptions" label="Priority" />
    </div>

    <div class="grid grid-cols-2 gap-4">
      <BaseInput v-model="form.startDate" type="date" label="Start Date" />
      <BaseInput
        v-model="form.endDate"
        type="date"
        label="End Date"
        required
        :error="errors.endDate"
      />
    </div>

    <div class="flex flex-col gap-1.5">
      <label class="text-sm font-medium text-slate-700">Color</label>
      <div class="flex gap-2 flex-wrap">
        <button
          v-for="c in colorOptions"
          :key="c"
          class="w-7 h-7 rounded-full border-2 transition-all"
          :class="form.color === c ? 'border-slate-700 scale-110' : 'border-transparent'"
          :style="{ backgroundColor: c }"
          @click="form.color = c"
        />
      </div>
    </div>

    <BaseInput
      v-model="form.tagsString"
      label="Tags"
      placeholder="frontend, api, design (comma separated)"
      hint="Separate tags with commas"
    />

    <div class="flex justify-end gap-3 pt-2 border-t border-slate-100">
      <BaseButton variant="secondary" @click="$emit('cancel')">Cancel</BaseButton>
      <BaseButton :loading="loading" @click="handleSubmit">
        {{ project ? 'Save Changes' : 'Create Project' }}
      </BaseButton>
    </div>
  </div>
</template>
