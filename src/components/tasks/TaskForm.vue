<script setup lang="ts">
  import { reactive, watch, computed } from 'vue'
  import type { Task, CreateTaskDto, Project } from '@/types'
  import { TaskStatus, Priority } from '@/types'
  import BaseInput from '@/components/ui/BaseInput.vue'
  import BaseSelect from '@/components/ui/BaseSelect.vue'
  import BaseButton from '@/components/ui/BaseButton.vue'
  import { parseTagsString } from '@/utils/string.utils'

  interface Props {
    task?: Task | null
    projects?: Project[]
    loading?: boolean
    defaultProjectId?: string
  }

  interface Emits {
    (e: 'submit', dto: CreateTaskDto): void
    (e: 'cancel'): void
  }

  const props = withDefaults(defineProps<Props>(), {
    task: null,
    projects: () => [],
    loading: false,
    defaultProjectId: '',
  })

  const emit = defineEmits<Emits>()

  const form = reactive({
    title: '',
    description: '',
    status: TaskStatus.TODO as TaskStatus,
    priority: Priority.MEDIUM as Priority,
    projectId: '',
    assigneeId: '' as string | null,
    dueDate: '',
    tagsString: '',
    estimatedHours: 0,
  })

  const errors = reactive<Record<string, string>>({})

  watch(
    () => props.task,
    (t) => {
      if (t) {
        form.title = t.title
        form.description = t.description
        form.status = t.status
        form.priority = t.priority
        form.projectId = t.projectId
        form.assigneeId = t.assigneeId
        form.dueDate = t.dueDate
        form.tagsString = t.tags.join(', ')
        form.estimatedHours = t.estimatedHours
      }
    },
    { immediate: true }
  )

  watch(
    () => props.defaultProjectId,
    (id) => {
      if (id && !form.projectId) form.projectId = id
    },
    { immediate: true }
  )

  const statusOptions = [
    { value: TaskStatus.TODO, label: 'To Do' },
    { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
    { value: TaskStatus.IN_REVIEW, label: 'In Review' },
    { value: TaskStatus.DONE, label: 'Done' },
    { value: TaskStatus.CANCELLED, label: 'Cancelled' },
  ]

  const priorityOptions = [
    { value: Priority.LOW, label: 'Low' },
    { value: Priority.MEDIUM, label: 'Medium' },
    { value: Priority.HIGH, label: 'High' },
    { value: Priority.URGENT, label: 'Urgent' },
  ]

  const projectOptions = computed(() => props.projects.map((p) => ({ value: p.id, label: p.name })))

  function validate(): boolean {
    Object.keys(errors).forEach((k) => delete errors[k])
    if (!form.title.trim()) errors.title = 'Title is required'
    if (!form.projectId) errors.projectId = 'Project is required'
    return Object.keys(errors).length === 0
  }

  function handleSubmit(): void {
    if (!validate()) return
    const dto: CreateTaskDto = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      projectId: form.projectId,
      assigneeId: form.assigneeId || null,
      dueDate: form.dueDate,
      tags: parseTagsString(form.tagsString),
      estimatedHours: Number(form.estimatedHours) || 0,
    }
    emit('submit', dto)
  }
</script>

<template>
  <div class="p-6 space-y-5">
    <BaseInput
      v-model="form.title"
      label="Task Title"
      placeholder="e.g. Implement checkout flow"
      required
      :error="errors.title"
    />
    <div class="flex flex-col gap-1.5">
      <label class="text-sm font-medium text-slate-700">Description</label>
      <textarea
        v-model="form.description"
        rows="3"
        placeholder="Task details..."
        class="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none hover:border-slate-300"
      />
    </div>

    <BaseSelect
      v-model="form.projectId"
      :options="projectOptions"
      label="Project"
      placeholder="Select a project"
      required
      :error="errors.projectId"
    />

    <div class="grid grid-cols-2 gap-4">
      <BaseSelect v-model="form.status" :options="statusOptions" label="Status" />
      <BaseSelect v-model="form.priority" :options="priorityOptions" label="Priority" />
    </div>

    <div class="grid grid-cols-2 gap-4">
      <BaseInput v-model="form.dueDate" type="date" label="Due Date" />
      <BaseInput
        v-model="form.estimatedHours"
        type="number"
        label="Estimated Hours"
        placeholder="0"
      />
    </div>

    <BaseInput
      v-model="form.tagsString"
      label="Tags"
      placeholder="frontend, api (comma separated)"
    />

    <div class="flex justify-end gap-3 pt-2 border-t border-slate-100">
      <BaseButton variant="secondary" @click="$emit('cancel')">Cancel</BaseButton>
      <BaseButton :loading="loading" @click="handleSubmit">
        {{ task ? 'Save Changes' : 'Create Task' }}
      </BaseButton>
    </div>
  </div>
</template>
