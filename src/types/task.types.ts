import type { Priority } from './project.types'

export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  IN_REVIEW = 'in_review',
  DONE = 'done',
  CANCELLED = 'cancelled',
}

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: Priority
  projectId: string
  assigneeId: string | null
  dueDate: string
  tags: string[]
  estimatedHours: number
  loggedHours: number
  createdAt: string
  updatedAt: string
}

export interface CreateTaskDto {
  title: string
  description: string
  status: TaskStatus
  priority: Priority
  projectId: string
  assigneeId: string | null
  dueDate: string
  tags: string[]
  estimatedHours: number
}

export interface UpdateTaskDto extends Partial<CreateTaskDto> {}

export interface TaskFiltersState {
  search: string
  status: TaskStatus | ''
  priority: Priority | ''
  projectId: string
  assigneeId: string
  tags: string[]
  dueDateFrom: string
  dueDateTo: string
}
