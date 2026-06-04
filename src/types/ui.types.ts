export enum NotificationType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message?: string
  duration?: number
  createdAt: number
}

export interface ModalState {
  isOpen: boolean
  component: string | null
  props: Record<string, unknown>
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface TableColumn<T = unknown> {
  key: string
  label: string
  sortable?: boolean
  width?: string
  align?: 'left' | 'center' | 'right'
  formatter?: (value: unknown, row: T) => string
}

export interface PaginationMeta {
  page: number
  perPage: number
  total: number
  totalPages: number
}

export type ViewMode = 'grid' | 'list'

export interface ActivityItem {
  id: string
  type:
    | 'task_created'
    | 'task_updated'
    | 'task_done'
    | 'project_created'
    | 'project_updated'
    | 'comment_added'
  userId: string
  entityId: string
  entityType: 'task' | 'project'
  entityTitle: string
  description: string
  createdAt: string
}
