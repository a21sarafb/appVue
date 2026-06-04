import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Project, CreateProjectDto, UpdateProjectDto, ProjectFilters } from '@/types'
import { projectService } from '@/services/project.service'
import { useAuthStore } from './auth.store'

export const useProjectStore = defineStore('projects', () => {
  const authStore = useAuthStore()

  // --- State ---
  const projects = ref<Project[]>([])
  const selectedProject = ref<Project | null>(null)
  const isLoading = ref(false)
  const isSubmitting = ref(false)
  const error = ref<string | null>(null)
  const filters = ref<ProjectFilters>({
    search: '',
    status: '',
    priority: '',
    tags: [],
  })

  // --- Getters ---
  const filteredProjects = computed(() => {
    let result = [...projects.value]

    if (filters.value.search) {
      const q = filters.value.search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
    }
    if (filters.value.status) {
      result = result.filter((p) => p.status === filters.value.status)
    }
    if (filters.value.priority) {
      result = result.filter((p) => p.priority === filters.value.priority)
    }
    if (filters.value.tags.length > 0) {
      result = result.filter((p) => filters.value.tags.some((tag) => p.tags.includes(tag)))
    }

    return result
  })

  const totalProjects = computed(() => projects.value.length)
  const activeProjects = computed(() => projects.value.filter((p) => p.status === 'active').length)
  const completedProjects = computed(
    () => projects.value.filter((p) => p.status === 'completed').length
  )
  const allTags = computed(() => {
    const tagSet = new Set<string>()
    projects.value.forEach((p) => p.tags.forEach((t) => tagSet.add(t)))
    return Array.from(tagSet).sort()
  })

  // --- Actions ---
  async function fetchProjects(): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      projects.value = await projectService.getAll()
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to load projects'
    } finally {
      isLoading.value = false
    }
  }

  async function fetchProject(id: string): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      selectedProject.value = await projectService.getById(id)
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to load project'
    } finally {
      isLoading.value = false
    }
  }

  async function createProject(dto: CreateProjectDto): Promise<Project> {
    if (!authStore.user) throw new Error('Not authenticated')
    isSubmitting.value = true
    error.value = null
    try {
      const project = await projectService.create(dto, authStore.user.id)
      projects.value.unshift(project)
      return project
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to create project'
      throw err
    } finally {
      isSubmitting.value = false
    }
  }

  async function updateProject(id: string, dto: UpdateProjectDto): Promise<Project> {
    isSubmitting.value = true
    error.value = null
    try {
      const updated = await projectService.update(id, dto)
      const index = projects.value.findIndex((p) => p.id === id)
      if (index !== -1) projects.value[index] = updated
      if (selectedProject.value?.id === id) selectedProject.value = updated
      return updated
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to update project'
      throw err
    } finally {
      isSubmitting.value = false
    }
  }

  async function deleteProject(id: string): Promise<void> {
    isSubmitting.value = true
    error.value = null
    try {
      await projectService.delete(id)
      projects.value = projects.value.filter((p) => p.id !== id)
      if (selectedProject.value?.id === id) selectedProject.value = null
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Failed to delete project'
      throw err
    } finally {
      isSubmitting.value = false
    }
  }

  function setFilters(newFilters: Partial<ProjectFilters>): void {
    filters.value = { ...filters.value, ...newFilters }
  }

  function clearFilters(): void {
    filters.value = { search: '', status: '', priority: '', tags: [] }
  }

  function clearError(): void {
    error.value = null
  }

  return {
    // State
    projects,
    selectedProject,
    isLoading,
    isSubmitting,
    error,
    filters,
    // Getters
    filteredProjects,
    totalProjects,
    activeProjects,
    completedProjects,
    allTags,
    // Actions
    fetchProjects,
    fetchProject,
    createProject,
    updateProject,
    deleteProject,
    setFilters,
    clearFilters,
    clearError,
  }
})
