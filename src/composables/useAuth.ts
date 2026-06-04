import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { useNotifications } from './useNotifications'
import type { LoginCredentials, UpdateProfileDto } from '@/types'

export function useAuth() {
  const authStore = useAuthStore()
  const router = useRouter()
  const notifications = useNotifications()

  const user = computed(() => authStore.user)
  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const isLoading = computed(() => authStore.isLoading)
  const isAdmin = computed(() => authStore.isAdmin)
  const isManager = computed(() => authStore.isManager)
  const userInitials = computed(() => authStore.userInitials)

  async function login(credentials: LoginCredentials): Promise<void> {
    try {
      await authStore.login(credentials)
      notifications.success('Welcome back!', `Logged in as ${authStore.user?.name}`)
      await router.push('/dashboard')
    } catch (err: unknown) {
      const apiError = err as { message?: string }
      notifications.error('Login failed', apiError.message ?? 'Invalid credentials')
      throw err
    }
  }

  async function logout(): Promise<void> {
    await authStore.logout()
    notifications.info('Logged out', 'See you next time!')
    await router.push('/login')
  }

  async function updateProfile(dto: UpdateProfileDto): Promise<void> {
    try {
      await authStore.updateProfile(dto)
      notifications.success('Profile updated', 'Your changes have been saved.')
    } catch (err: unknown) {
      const apiError = err as { message?: string }
      notifications.error('Update failed', apiError.message)
      throw err
    }
  }

  async function initialize(): Promise<void> {
    await authStore.fetchCurrentUser()
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin,
    isManager,
    userInitials,
    login,
    logout,
    updateProfile,
    initialize,
  }
}
