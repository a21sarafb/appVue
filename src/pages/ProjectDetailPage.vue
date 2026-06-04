<script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import { useProjects } from '@/composables/useProjects'
  import { useTasks } from '@/composables/useTasks'
  import type { Task, CreateTaskDto } from '@/types'
  import { ProjectStatus, TaskStatus } from '@/types'
  import TaskCard from '@/components/tasks/TaskCard.vue'
  import TaskForm from '@/components/tasks/TaskForm.vue'
  import BaseModal from '@/components/ui/BaseModal.vue'
  import BaseButton from '@/components/ui/BaseButton.vue'
  import BaseSpinner from '@/components/ui/BaseSpinner.vue'
  import BaseBadge from '@/components/ui/BaseBadge.vue'
  import { formatDate } from '@/utils/date.utils'

  const props = defineProps<{ id: string }>()
  const router = useRouter()

  const { selectedProject, isLoading: projectLoading, fetchProject } = useProjects()
  const {
    tasks,
    isLoading: tasksLoading,
    isSubmitting,
    fetchTasksByProject,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
  } = useTasks()

  const showTaskModal = ref(false)
  const editingTask = ref<Task | null>(null)

  const projectTasks = computed(() => tasks.value.filter((t) => t.projectId === props.id))

  const statusGroups = computed(
    (): Record<string, typeof projectTasks.value> => ({
      [TaskStatus.TODO]: projectTasks.value.filter((t) => t.status === TaskStatus.TODO),
      [TaskStatus.IN_PROGRESS]: projectTasks.value.filter(
        (t) => t.status === TaskStatus.IN_PROGRESS
      ),
      [TaskStatus.IN_REVIEW]: projectTasks.value.filter((t) => t.status === TaskStatus.IN_REVIEW),
      [TaskStatus.DONE]: projectTasks.value.filter((t) => t.status === TaskStatus.DONE),
    })
  )

  const columns = [
    { key: TaskStatus.TODO, label: 'To Do' },
    { key: TaskStatus.IN_PROGRESS, label: 'In Progress' },
    { key: TaskStatus.IN_REVIEW, label: 'In Review' },
    { key: TaskStatus.DONE, label: 'Done' },
  ]

  onMounted(async () => {
    await Promise.all([fetchProject(props.id), fetchTasksByProject(props.id)])
  })

  const statusVariant: Record<ProjectStatus, string> = {
    [ProjectStatus.ACTIVE]: 'success',
    [ProjectStatus.PLANNING]: 'info',
    [ProjectStatus.ON_HOLD]: 'warning',
    [ProjectStatus.COMPLETED]: 'default',
    [ProjectStatus.CANCELLED]: 'danger',
  }

  function openCreateTask(): void {
    editingTask.value = null
    showTaskModal.value = true
  }

  function openEditTask(task: Task): void {
    editingTask.value = task
    showTaskModal.value = true
  }

  async function handleTaskSubmit(dto: CreateTaskDto): Promise<void> {
    if (editingTask.value) {
      await updateTask(editingTask.value.id, dto)
    } else {
      await createTask(dto)
    }
    showTaskModal.value = false
  }

  async function handleDeleteTask(id: string): Promise<void> {
    if (!confirm('Delete this task?')) return
    await deleteTask(id)
  }
</script>

<template>
  <div>
    <!-- Back -->
    <button
      class="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
      @click="router.push('/projects')"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <path d="M9 2L4 7l5 5" />
      </svg>
      Back to Projects
    </button>

    <div v-if="projectLoading" class="flex justify-center py-20">
      <BaseSpinner size="lg" />
    </div>

    <template v-else-if="selectedProject">
      <!-- Project header -->
      <div class="flex items-start justify-between mb-6">
        <div class="flex items-start gap-4">
          <div
            class="w-4 h-4 rounded-full mt-1.5 flex-shrink-0"
            :style="{ backgroundColor: selectedProject.color }"
          />
          <div>
            <h1 class="page-title">{{ selectedProject.name }}</h1>
            <p class="text-sm text-slate-500 mt-1 max-w-xl">{{ selectedProject.description }}</p>
            <div class="flex flex-wrap gap-2 mt-3">
              <BaseBadge :variant="statusVariant[selectedProject.status] as any">{{
                selectedProject.status
              }}</BaseBadge>
              <BaseBadge variant="default">{{ selectedProject.priority }}</BaseBadge>
              <span class="text-xs text-slate-400"
                >{{ formatDate(selectedProject.startDate) }} →
                {{ formatDate(selectedProject.endDate) }}</span
              >
            </div>
          </div>
        </div>
        <BaseButton @click="openCreateTask">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M7 1v12M1 7h12" />
          </svg>
          Add Task
        </BaseButton>
      </div>

      <!-- Progress bar -->
      <div class="mb-6">
        <div class="flex justify-between text-xs text-slate-500 mb-1.5">
          <span
            >{{ selectedProject.completedTaskCount }} / {{ selectedProject.taskCount }} tasks
            completed</span
          >
          <span class="font-semibold text-slate-700">{{ selectedProject.progress }}%</span>
        </div>
        <div class="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            class="h-2 rounded-full transition-all duration-500"
            :style="{
              width: `${selectedProject.progress}%`,
              backgroundColor: selectedProject.color,
            }"
          />
        </div>
      </div>

      <!-- Kanban columns -->
      <div v-if="tasksLoading" class="flex justify-center py-16">
        <BaseSpinner />
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div v-for="col in columns" :key="col.key" class="bg-slate-50 rounded-xl p-4">
          <div class="flex items-center justify-between mb-3">
            <h3 class="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {{ col.label }}
            </h3>
            <span
              class="text-xs font-semibold text-slate-400 bg-slate-200 rounded-full px-2 py-0.5"
            >
              {{ statusGroups[col.key].length }}
            </span>
          </div>
          <div class="space-y-3">
            <TaskCard
              v-for="task in statusGroups[col.key]"
              :key="task.id"
              :task="task"
              @edit="openEditTask"
              @delete="handleDeleteTask"
              @status-change="moveTask"
            />
            <div
              v-if="statusGroups[col.key].length === 0"
              class="text-center py-8 text-xs text-slate-300"
            >
              No tasks
            </div>
          </div>
        </div>
      </div>
    </template>

    <div v-else class="text-center py-20 text-slate-400">
      <p class="text-lg font-medium">Project not found</p>
    </div>

    <!-- Task modal -->
    <BaseModal
      :open="showTaskModal"
      :title="editingTask ? 'Edit Task' : 'New Task'"
      size="lg"
      @close="showTaskModal = false"
    >
      <TaskForm
        :task="editingTask"
        :projects="selectedProject ? [selectedProject] : []"
        :default-project-id="id"
        :loading="isSubmitting"
        @submit="handleTaskSubmit"
        @cancel="showTaskModal = false"
      />
    </BaseModal>
  </div>
</template>
