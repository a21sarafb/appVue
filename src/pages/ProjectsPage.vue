<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import { useProjects } from '@/composables/useProjects'
  import type { Project, CreateProjectDto } from '@/types'
  import ProjectCard from '@/components/projects/ProjectCard.vue'
  import ProjectForm from '@/components/projects/ProjectForm.vue'
  import BaseModal from '@/components/ui/BaseModal.vue'
  import BaseButton from '@/components/ui/BaseButton.vue'
  import BaseInput from '@/components/ui/BaseInput.vue'
  import BaseSpinner from '@/components/ui/BaseSpinner.vue'

  const router = useRouter()
  const {
    filteredProjects,
    isLoading,
    isSubmitting,
    filters,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
    setFilters,
  } = useProjects()

  const showModal = ref(false)
  const editingProject = ref<Project | null>(null)

  onMounted(() => fetchProjects())

  function openCreate(): void {
    editingProject.value = null
    showModal.value = true
  }

  function openEdit(project: Project): void {
    editingProject.value = project
    showModal.value = true
  }

  async function handleSubmit(dto: CreateProjectDto): Promise<void> {
    if (editingProject.value) {
      await updateProject(editingProject.value.id, dto)
    } else {
      await createProject(dto)
    }
    showModal.value = false
  }

  async function handleDelete(id: string): Promise<void> {
    if (!confirm('Are you sure you want to delete this project?')) return
    await deleteProject(id)
  }
</script>

<template>
  <div>
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="page-title">Projects</h1>
        <p class="text-sm text-slate-500 mt-1">Manage and track all your projects</p>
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
        New Project
      </BaseButton>
    </div>

    <!-- Search -->
    <div class="mb-6 max-w-sm">
      <BaseInput
        :model-value="filters.search"
        placeholder="Search projects..."
        @update:model-value="setFilters({ search: $event as string })"
      />
    </div>

    <!-- Loading -->
    <div v-if="isLoading" class="flex justify-center py-20">
      <BaseSpinner size="lg" />
    </div>

    <!-- Empty -->
    <div v-else-if="filteredProjects.length === 0" class="text-center py-20 text-slate-400">
      <p class="text-lg font-medium text-slate-600 mb-1">No projects found</p>
      <p class="text-sm">Create your first project to get started.</p>
    </div>

    <!-- Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <ProjectCard
        v-for="project in filteredProjects"
        :key="project.id"
        :project="project"
        @view="router.push(`/projects/${$event}`)"
        @edit="openEdit"
        @delete="handleDelete"
      />
    </div>

    <!-- Modal -->
    <BaseModal
      :open="showModal"
      :title="editingProject ? 'Edit Project' : 'New Project'"
      size="lg"
      @close="showModal = false"
    >
      <ProjectForm
        :project="editingProject"
        :loading="isSubmitting"
        @submit="handleSubmit"
        @cancel="showModal = false"
      />
    </BaseModal>
  </div>
</template>
