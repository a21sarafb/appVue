export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  DEVELOPER = 'developer',
  VIEWER = 'viewer',
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: UserRole
  jobTitle: string
  department: string
  createdAt: string
  preferences: UserPreferences
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  notifications: boolean
  emailDigest: boolean
  defaultView: 'grid' | 'list'
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
  expiresAt: string
}

export interface UpdateProfileDto {
  name?: string
  jobTitle?: string
  department?: string
  preferences?: Partial<UserPreferences>
}
