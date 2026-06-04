import { computed } from 'vue'
import { useTaskStore } from '@/stores/task.store'
import { useNotifications } from './useNotifications'
import type { CreateTaskDto, UpdateTaskDto } from '@/types'
import { TaskStatus } from '@/types'

export function useTasks() {
  const store = useTaskStore()
  const notifications = useNotifications()

  const tasks = computed(() => store.tasks)
  const filteredTasks = computed(() => store.filteredTasks)
  const tasksByStatus = computed(() => store.tasksByStatus)
  const stats = computed(() => store.stats)
  const isLoading = computed(() => store.isLoading)
  const isSubmitting = computed(() => store.isSubmitting)
  const filters = computed(() => store.filters)
  const allTags = computed(() => store.allTags)

  async function fetchTasks(): Promise<void> {
    if (store.tasks.length === 0) {
      await store.fetchTasks()
    }
  }

  async function fetchTasksByProject(projectId: string): Promise<void> {
    await store.fetchTasksByProject(projectId)
  }

  async function createTask(dto: CreateTaskDto): Promise<void> {
    try {
      await store.createTask(dto)
      notifications.success('Task created', `"${dto.title}" has been added.`)
    } catch {
      notifications.error('Creation failed', 'Could not create the task.')
      throw new Error('Task creation failed')
    }
  }

  async function updateTask(id: string, dto: UpdateTaskDto): Promise<void> {
    try {
      await store.updateTask(id, dto)
      notifications.success('Task updated', 'Changes have been saved.')
    } catch {
      notifications.error('Update failed', 'Could not update the task.')
      throw new Error('Task update failed')
    }
  }

  async function deleteTask(id: string): Promise<void> {
    try {
      await store.deleteTask(id)
      notifications.success('Task deleted', 'The task has been removed.')
    } catch {
      notifications.error('Delete failed', 'Could not delete the task.')
      throw new Error('Task deletion failed')
    }
  }

  async function moveTask(id: string, status: TaskStatus): Promise<void> {
    try {
      await store.updateTaskStatus(id, status)
    } catch {
      notifications.error('Update failed', 'Could not move the task.')
    }
  }

  function setFilters(newFilters: Parameters<typeof store.setFilters>[0]): void {
    store.setFilters(newFilters)
  }

  function clearFilters(): void {
    store.clearFilters()
  }

  function getTasksForProject(projectId: string) {
    return computed(() => store.tasks.filter((t) => t.projectId === projectId))
  }

  return {
    tasks,
    filteredTasks,
    tasksByStatus,
    stats,
    isLoading,
    isSubmitting,
    filters,
    allTags,
    TaskStatus,
    fetchTasks,
    fetchTasksByProject,
    createTask,
    updateTask,
    deleteTask,
    moveTask,
    setFilters,
    clearFilters,
    getTasksForProject,
  }
}
