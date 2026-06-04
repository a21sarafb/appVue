import type { Task, CreateTaskDto, UpdateTaskDto } from '@/types'
import { MOCK_TASKS } from '@/utils/mock-data'
import { generateId } from '@/utils/string.utils'
import { mockDelay } from './api'

const STORAGE_KEY = 'pm_tasks'

function getTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Task[]) : [...MOCK_TASKS]
  } catch {
    return [...MOCK_TASKS]
  }
}

function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

// Seed initial data
if (!localStorage.getItem(STORAGE_KEY)) {
  saveTasks([...MOCK_TASKS])
}

export const taskService = {
  async getAll(): Promise<Task[]> {
    await mockDelay(350)
    return getTasks()
  },

  async getByProject(projectId: string): Promise<Task[]> {
    await mockDelay(300)
    const tasks = getTasks()
    return tasks.filter((t) => t.projectId === projectId)
  },

  async getById(id: string): Promise<Task> {
    await mockDelay(200)
    const tasks = getTasks()
    const task = tasks.find((t) => t.id === id)
    if (!task) throw { message: `Task with id "${id}" not found`, statusCode: 404 }
    return task
  },

  async create(dto: CreateTaskDto): Promise<Task> {
    await mockDelay(400)
    const tasks = getTasks()
    const now = new Date().toISOString()
    const newTask: Task = {
      id: `task-${generateId()}`,
      ...dto,
      loggedHours: 0,
      createdAt: now,
      updatedAt: now,
    }
    tasks.unshift(newTask)
    saveTasks(tasks)
    return newTask
  },

  async update(id: string, dto: UpdateTaskDto): Promise<Task> {
    await mockDelay(400)
    const tasks = getTasks()
    const index = tasks.findIndex((t) => t.id === id)
    if (index === -1) throw { message: `Task not found`, statusCode: 404 }

    const updated: Task = {
      ...tasks[index],
      ...dto,
      id,
      updatedAt: new Date().toISOString(),
    }
    tasks[index] = updated
    saveTasks(tasks)
    return updated
  },

  async delete(id: string): Promise<void> {
    await mockDelay(300)
    const tasks = getTasks()
    const filtered = tasks.filter((t) => t.id !== id)
    if (filtered.length === tasks.length) {
      throw { message: `Task not found`, statusCode: 404 }
    }
    saveTasks(filtered)
  },

  async bulkUpdateStatus(ids: string[], status: string): Promise<Task[]> {
    await mockDelay(400)
    const tasks = getTasks()
    const now = new Date().toISOString()
    const updatedTasks: Task[] = []

    for (const id of ids) {
      const index = tasks.findIndex((t) => t.id === id)
      if (index !== -1) {
        tasks[index] = { ...tasks[index], status: status as Task['status'], updatedAt: now }
        updatedTasks.push(tasks[index])
      }
    }

    saveTasks(tasks)
    return updatedTasks
  },
}
