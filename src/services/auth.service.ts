import type { LoginCredentials, AuthResponse, User, UpdateProfileDto } from '@/types'
import { MOCK_USERS, MOCK_CREDENTIALS } from '@/utils/mock-data'
import { generateId } from '@/utils/string.utils'
import { mockDelay } from './api'

const STORAGE_KEY_USERS = 'pm_users'
const STORAGE_KEY_TOKEN = 'auth_token'
const STORAGE_KEY_USER = 'auth_user'

function getUsers(): User[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS)
    return raw ? (JSON.parse(raw) as User[]) : [...MOCK_USERS]
  } catch {
    return [...MOCK_USERS]
  }
}

function saveUsers(users: User[]): void {
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users))
}

// Initialize users in storage if not present
if (!localStorage.getItem(STORAGE_KEY_USERS)) {
  saveUsers([...MOCK_USERS])
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await mockDelay(600)

    const match = MOCK_CREDENTIALS.find(
      (c) => c.email === credentials.email && c.password === credentials.password
    )

    if (!match) {
      throw { message: 'Invalid email or password', statusCode: 401 }
    }

    const users = getUsers()
    const user = users.find((u) => u.id === match.userId)
    if (!user) {
      throw { message: 'User not found', statusCode: 404 }
    }

    const token = `mock-jwt-${generateId()}`
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString()

    localStorage.setItem(STORAGE_KEY_TOKEN, token)
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user))

    return { user, token, expiresAt }
  },

  async logout(): Promise<void> {
    await mockDelay(200)
    localStorage.removeItem(STORAGE_KEY_TOKEN)
    localStorage.removeItem(STORAGE_KEY_USER)
  },

  async getCurrentUser(): Promise<User | null> {
    await mockDelay(200)
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USER)
      if (!raw) return null
      const user = JSON.parse(raw) as User
      // Refresh from users store
      const users = getUsers()
      return users.find((u) => u.id === user.id) ?? user
    } catch {
      return null
    }
  },

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<User> {
    await mockDelay(400)
    const users = getUsers()
    const index = users.findIndex((u) => u.id === userId)
    if (index === -1) throw { message: 'User not found', statusCode: 404 }

    const updated: User = {
      ...users[index],
      ...dto,
      preferences: {
        ...users[index].preferences,
        ...(dto.preferences ?? {}),
      },
    }
    users[index] = updated
    saveUsers(users)
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated))
    return updated
  },

  getToken(): string | null {
    return localStorage.getItem(STORAGE_KEY_TOKEN)
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(STORAGE_KEY_TOKEN)
  },
}
