import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Task, CreateTaskDto, UpdateTaskDto, TaskFiltersState } from '@/types'
import { TaskStatus } from '@/types'
import { taskService } from '@/services/task.service'

export const useTaskStore = defineStore('tasks', () => {
  // --- State ---
  const tasks = ref<Task[]>([])
  const selectedTask = ref<Task | null>(null)
  const isLoading = ref(false)
  const isSubmitting = ref(false)
  const error = ref<string | null>(null)
  const filters = ref<TaskFiltersState>({
    search: '',
    status: '',
    priority: '',
    projectId: '',
    assigneeId: '',
    tags: [],
    dueDateFrom: '',
    dueDateTo: '',
  })

  // --- Getters ---
  const filteredTasks = computed(() => {
    let result = [...tasks.value]

    if (filters.value.search) {
      const q = filters.value.search.toLowerCase()
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      )
    }
    if (filters.value.status) {
      result = result.filter((t) => t.status === filters.value.status)
    }
    if (filters.value.priority) {
      result = result.filter((t) => t.priority === filters.value.priority)
    }
    if (filters.value.projectId) {
      result = result.filter((t) => t.projectId === filters.value.projectId)
    }
    if (filters.value.assigneeId) {
      result = result.filter((t) => t.assigneeId === filters.value.assigneeId)
    }
    if (filters.value.tags.length > 0) {
      result = result.filter((t) => filters.value.tags.some((tag) => t.tags.includes(tag)))
    }
    if (filters.value.dueDateFrom) {
      result = result.filter((t) => t.dueDate >= filters.value.dueDateFrom)
    }
    if (filters.value.dueDateTo) {
      result = result.filter((t) => t.dueDate <= filters.value.dueDateTo)
    }

    return result
  })

  const tasksByStatus = computed(() => ({
    [TaskStatus.TODO]: tasks.value.filter((t) => t.status === TaskStatus.TODO),
    [TaskStatus.IN_PROGRESS]: tasks.value.filter((t) => t.status === TaskStatus.IN_PROGRESS),
    [TaskStatus.IN_REVIEW]: tasks.value.filter((t) => t.status === TaskStatus.IN_REVIEW),
    [TaskStatus.DONE]: tasks.value.filter((t) => t.status === TaskStatus.DONE),
    [TaskStatus.CANCELLED]: tasks.value.filter((t) => t.status === TaskStatus.CANCELLED),
  }))

  const stats = computed(() => ({
    total: tasks.value.length,
    todo: tasks.value.filter((t) => t.status === TaskStatus.TODO).length,
    inProgress: tasks.value.filter((t) => t.status === TaskStatus.IN_PROGRESS).length,
    inReview: tasks.value.filter((t) => t.status === TaskStatus.IN_REVIEW).length,
    done: tasks.value.filter((t) => t.status === TaskStatus.DONE).length,
    overdue: tasks.value.filter(
      (t) => t.dueDate < new Date().toISOString().split('T')[0] && t.status !== TaskStatus.DONE
    ).length,
    totalEstimatedHours: tasks.value.reduce((sum, t) => sum + t.estimatedHours, 0),
    totalLoggedHours: tasks.value.reduce((sum, t) => sum + t.loggedHours, 0),
  }))

  const tasksByProject = computed(() => {
    const map: Record<string, Task[]> = {}
    tasks.value.forEach((t) => {
      if (!map[t.projectId]) map[t.projectId] = []
      map[t.projectId].push(t)
    })
    return map
  })

  const allTags = computed(() => {
    const tagSet = new Set<string>()
    tasks.value.forEach((t) => t.tags.forEach((tag) => tagSet.add(tag)))
    return Array.from(tagSet).sort()
  })

  // --- Actions ---
  async function fetchTasks(): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      tasks.value = await taskService.getAll()
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to load tasks'
    } finally {
      isLoading.value = false
    }
  }

  async function fetchTasksByProject(projectId: string): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      const projectTasks = await taskService.getByProject(projectId)
      // Merge into tasks array without removing other project tasks
      const otherTasks = tasks.value.filter((t) => t.projectId !== projectId)
      tasks.value = [...otherTasks, ...projectTasks]
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to load tasks'
    } finally {
      isLoading.value = false
    }
  }

  async function createTask(dto: CreateTaskDto): Promise<Task> {
    isSubmitting.value = true
    error.value = null
    try {
      const task = await taskService.create(dto)
      tasks.value.unshift(task)
      return task
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to create task'
      throw err
    } finally {
      isSubmitting.value = false
    }
  }

  async function updateTask(id: string, dto: UpdateTaskDto): Promise<Task> {
    isSubmitting.value = true
    error.value = null
    try {
      const updated = await taskService.update(id, dto)
      const index = tasks.value.findIndex((t) => t.id === id)
      if (index !== -1) tasks.value[index] = updated
      if (selectedTask.value?.id === id) selectedTask.value = updated
      return updated
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to update task'
      throw err
    } finally {
      isSubmitting.value = false
    }
  }

  async function deleteTask(id: string): Promise<void> {
    isSubmitting.value = true
    error.value = null
    try {
      await taskService.delete(id)
      tasks.value = tasks.value.filter((t) => t.id !== id)
      if (selectedTask.value?.id === id) selectedTask.value = null
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to delete task'
      throw err
    } finally {
      isSubmitting.value = false
    }
  }

  async function updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
    return updateTask(id, { status })
  }

  function setFilters(newFilters: Partial<TaskFiltersState>): void {
    filters.value = { ...filters.value, ...newFilters }
  }

  function clearFilters(): void {
    filters.value = {
      search: '',
      status: '',
      priority: '',
      projectId: '',
      assigneeId: '',
      tags: [],
      dueDateFrom: '',
      dueDateTo: '',
    }
  }

  function clearError(): void {
    error.value = null
  }

  return {
    // State
    tasks,
    selectedTask,
    isLoading,
    isSubmitting,
    error,
    filters,
    // Getters
    filteredTasks,
    tasksByStatus,
    stats,
    tasksByProject,
    allTags,
    // Actions
    fetchTasks,
    fetchTasksByProject,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    setFilters,
    clearFilters,
    clearError,
  }
})
