import type { Project, CreateProjectDto, UpdateProjectDto } from '@/types'
import { MOCK_PROJECTS } from '@/utils/mock-data'
import { generateId } from '@/utils/string.utils'
import { mockDelay } from './api'

const STORAGE_KEY = 'pm_projects'

function getProjects(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Project[]) : [...MOCK_PROJECTS]
  } catch {
    return [...MOCK_PROJECTS]
  }
}

function saveProjects(projects: Project[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

// Seed initial data
if (!localStorage.getItem(STORAGE_KEY)) {
  saveProjects([...MOCK_PROJECTS])
}

export const projectService = {
  async getAll(): Promise<Project[]> {
    await mockDelay(350)
    return getProjects()
  },

  async getById(id: string): Promise<Project> {
    await mockDelay(250)
    const projects = getProjects()
    const project = projects.find((p) => p.id === id)
    if (!project) throw { message: `Project with id "${id}" not found`, statusCode: 404 }
    return project
  },

  async create(dto: CreateProjectDto, ownerId: string): Promise<Project> {
    await mockDelay(400)
    const projects = getProjects()
    const now = new Date().toISOString()
    const newProject: Project = {
      id: `proj-${generateId()}`,
      ...dto,
      ownerId,
      memberIds: [ownerId],
      progress: 0,
      taskCount: 0,
      completedTaskCount: 0,
      createdAt: now,
      updatedAt: now,
    }
    projects.unshift(newProject)
    saveProjects(projects)
    return newProject
  },

  async update(id: string, dto: UpdateProjectDto): Promise<Project> {
    await mockDelay(400)
    const projects = getProjects()
    const index = projects.findIndex((p) => p.id === id)
    if (index === -1) throw { message: `Project not found`, statusCode: 404 }

    const updated: Project = {
      ...projects[index],
      ...dto,
      id,
      updatedAt: new Date().toISOString(),
    }
    projects[index] = updated
    saveProjects(projects)
    return updated
  },

  async delete(id: string): Promise<void> {
    await mockDelay(300)
    const projects = getProjects()
    const filtered = projects.filter((p) => p.id !== id)
    if (filtered.length === projects.length) {
      throw { message: `Project not found`, statusCode: 404 }
    }
    saveProjects(filtered)
  },

  async updateProgress(id: string, completedTasks: number, totalTasks: number): Promise<Project> {
    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)
    return this.update(id, {
      progress,
      taskCount: totalTasks,
      completedTaskCount: completedTasks,
    })
  },
}
