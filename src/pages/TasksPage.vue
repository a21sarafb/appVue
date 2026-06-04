<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useTasks } from '@/composables/useTasks'
  import { useProjects } from '@/composables/useProjects'
  import type { Task, CreateTaskDto } from '@/types'
  import TaskCard from '@/components/tasks/TaskCard.vue'
  import TaskForm from '@/components/tasks/TaskForm.vue'
  import TaskFilters from '@/components/tasks/TaskFilters.vue'
  import BaseModal from '@/components/ui/BaseModal.vue'
  import BaseButton from '@/components/ui/BaseButton.vue'
  import BaseSpinner from '@/components/ui/BaseSpinner.vue'
  import BasePagination from '@/components/ui/BasePagination.vue'
  import { usePagination } from '@/composables/usePagination'

  const {
    filteredTasks,
    isLoading,
    isSubmitting,
    filters,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    setFilters,
    clearFilters,
  } = useTasks()

  const { projects, fetchProjects } = useProjects()

  const showModal = ref(false)
  const editingTask = ref<Task | null>(null)

  const pagination = usePagination(filteredTasks, { initialPerPage: 12 })

  onMounted(async () => {
    await Promise.all([fetchTasks(), fetchProjects()])
  })

  function openCreate(): void {
    editingTask.value = null
    showModal.value = true
  }

  function openEdit(task: Task): void {
    editingTask.value = task
    showModal.value = true
  }

  async function handleSubmit(dto: CreateTaskDto): Promise<void> {
    if (editingTask.value) {
      await updateTask(editingTask.value.id, dto)
    } else {
      await createTask(dto)
    }
    showModal.value = false
  }

  async function handleDelete(id: string): Promise<void> {
    if (!confirm('Delete this task?')) return
    await deleteTask(id)
  }
</script>

<template>
  <div>
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="page-title">Tasks</h1>
        <p class="text-sm text-slate-500 mt-1">View and manage all tasks across projects</p>
      </div>
      <BaseButton @click="openCreate">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        >
          <path d="M8 2v12M2 8h12" />
        </svg>
        New Task
      </BaseButton>
    </div>

    <!-- Filters -->
    <div class="mb-6">
      <TaskFilters
        :filters="filters"
        :projects="projects"
        @update="setFilters"
        @clear="clearFilters"
      />
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="flex justify-center py-20">
      <BaseSpinner size="lg" />
    </div>

    <!-- Empty -->
    <div v-else-if="filteredTasks.length === 0" class="text-center py-20 text-slate-400">
      <p class="text-lg font-medium text-slate-600 mb-1">No tasks found</p>
      <p class="text-sm">Try adjusting your filters or create a new task.</p>
    </div>

    <template v-else>
      <!-- Task grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
        <TaskCard
          v-for="task in pagination.paginatedItems.value"
          :key="task.id"
          :task="task"
          @edit="openEdit"
          @delete="handleDelete"
          @status-change="moveTask"
        />
      </div>

      <!-- Pagination -->
      <BasePagination
        v-if="pagination.meta.value.totalPages > 1"
        :page="pagination.page.value"
        :total-pages="pagination.meta.value.totalPages"
        :page-numbers="pagination.pageNumbers.value"
        :from="pagination.meta.value.from"
        :to="pagination.meta.value.to"
        :total="pagination.meta.value.total"
        @go-to="pagination.goToPage"
        @prev="pagination.prevPage"
        @next="pagination.nextPage"
      />
    </template>

    <!-- Modal -->
    <BaseModal
      :open="showModal"
      :title="editingTask ? 'Edit Task' : 'New Task'"
      size="lg"
      @close="showModal = false"
    >
      <TaskForm
        :task="editingTask"
        :projects="projects"
        :loading="isSubmitting"
        @submit="handleSubmit"
        @cancel="showModal = false"
      />
    </BaseModal>
  </div>
</template>
