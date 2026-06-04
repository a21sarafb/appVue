export enum ProjectStatus {
  PLANNING = 'planning',
  ACTIVE = 'active',
  ON_HOLD = 'on_hold',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  priority: Priority
  color: string
  startDate: string
  endDate: string
  ownerId: string
  memberIds: string[]
  tags: string[]
  progress: number
  taskCount: number
  completedTaskCount: number
  createdAt: string
  updatedAt: string
}

export interface CreateProjectDto {
  name: string
  description: string
  status: ProjectStatus
  priority: Priority
  color: string
  startDate: string
  endDate: string
  tags: string[]
}

export interface UpdateProjectDto extends Partial<CreateProjectDto> {
  progress?: number
  taskCount?: number
  completedTaskCount?: number
}

export interface ProjectFilters {
  search: string
  status: ProjectStatus | ''
  priority: Priority | ''
  tags: string[]
}
