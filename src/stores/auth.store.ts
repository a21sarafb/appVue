import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, LoginCredentials, UpdateProfileDto } from '@/types'
import { authService } from '@/services/auth.service'

export const useAuthStore = defineStore('auth', () => {
  // --- State ---
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // --- Getters ---
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userInitials = computed(() => {
    if (!user.value) return ''
    const parts = user.value.name.trim().split(/\s+/)
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  })
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isManager = computed(() => user.value?.role === 'admin' || user.value?.role === 'manager')

  // --- Actions ---
  async function login(credentials: LoginCredentials): Promise<void> {
    isLoading.value = true
    error.value = null
    try {
      const response = await authService.login(credentials)
      user.value = response.user
      token.value = response.token
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Login failed'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  async function logout(): Promise<void> {
    isLoading.value = true
    try {
      await authService.logout()
    } finally {
      user.value = null
      token.value = null
      isLoading.value = false
    }
  }

  async function fetchCurrentUser(): Promise<void> {
    isLoading.value = true
    try {
      const storedToken = authService.getToken()
      if (!storedToken) {
        user.value = null
        token.value = null
        return
      }
      token.value = storedToken
      const currentUser = await authService.getCurrentUser()
      user.value = currentUser
    } catch {
      user.value = null
      token.value = null
    } finally {
      isLoading.value = false
    }
  }

  async function updateProfile(dto: UpdateProfileDto): Promise<void> {
    if (!user.value) throw new Error('Not authenticated')
    isLoading.value = true
    error.value = null
    try {
      const updated = await authService.updateProfile(user.value.id, dto)
      user.value = updated
    } catch (err: unknown) {
      const apiError = err as { message: string }
      error.value = apiError.message ?? 'Update failed'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  function clearError(): void {
    error.value = null
  }

  return {
    // State
    user,
    token,
    isLoading,
    error,
    // Getters
    isAuthenticated,
    userInitials,
    isAdmin,
    isManager,
    // Actions
    login,
    logout,
    fetchCurrentUser,
    updateProfile,
    clearError,
  }
})
