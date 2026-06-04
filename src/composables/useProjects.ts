import { computed } from 'vue'
import { useProjectStore } from '@/stores/project.store'
import { useNotifications } from './useNotifications'
import type { CreateProjectDto, UpdateProjectDto } from '@/types'

export function useProjects() {
  const store = useProjectStore()
  const notifications = useNotifications()

  const projects = computed(() => store.projects)
  const filteredProjects = computed(() => store.filteredProjects)
  const selectedProject = computed(() => store.selectedProject)
  const isLoading = computed(() => store.isLoading)
  const isSubmitting = computed(() => store.isSubmitting)
  const filters = computed(() => store.filters)
  const allTags = computed(() => store.allTags)
  const stats = computed(() => ({
    total: store.totalProjects,
    active: store.activeProjects,
    completed: store.completedProjects,
  }))

  async function fetchProjects(): Promise<void> {
    if (store.projects.length === 0) {
      await store.fetchProjects()
    }
  }

  async function fetchProject(id: string): Promise<void> {
    await store.fetchProject(id)
  }

  async function createProject(dto: CreateProjectDto): Promise<void> {
    try {
      await store.createProject(dto)
      notifications.success('Project created', `"${dto.name}" has been created successfully.`)
    } catch {
      notifications.error('Creation failed', 'Could not create the project. Please try again.')
      throw new Error('Project creation failed')
    }
  }

  async function updateProject(id: string, dto: UpdateProjectDto): Promise<void> {
    try {
      await store.updateProject(id, dto)
      notifications.success('Project updated', 'Changes have been saved.')
    } catch {
      notifications.error('Update failed', 'Could not update the project.')
      throw new Error('Project update failed')
    }
  }

  async function deleteProject(id: string): Promise<void> {
    try {
      await store.deleteProject(id)
      notifications.success('Project deleted', 'The project has been removed.')
    } catch {
      notifications.error('Delete failed', 'Could not delete the project.')
      throw new Error('Project deletion failed')
    }
  }

  function setFilters(filters: Parameters<typeof store.setFilters>[0]): void {
    store.setFilters(filters)
  }

  function clearFilters(): void {
    store.clearFilters()
  }

  return {
    projects,
    filteredProjects,
    selectedProject,
    isLoading,
    isSubmitting,
    filters,
    allTags,
    stats,
    fetchProjects,
    fetchProject,
    createProject,
    updateProject,
    deleteProject,
    setFilters,
    clearFilters,
  }
}
