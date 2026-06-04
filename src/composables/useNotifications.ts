import { computed } from 'vue'
import { useUiStore } from '@/stores/ui.store'
import { NotificationType } from '@/types'

export function useNotifications() {
  const uiStore = useUiStore()

  const notifications = computed(() => uiStore.notifications)

  function success(title: string, message?: string): string {
    return uiStore.notifySuccess(title, message)
  }

  function error(title: string, message?: string): string {
    return uiStore.notifyError(title, message)
  }

  function warning(title: string, message?: string): string {
    return uiStore.notifyWarning(title, message)
  }

  function info(title: string, message?: string): string {
    return uiStore.notifyInfo(title, message)
  }

  function dismiss(id: string): void {
    uiStore.removeNotification(id)
  }

  function fromApiError(err: unknown, fallback = 'An error occurred'): string {
    const apiError = err as { message?: string }
    return error(apiError?.message ?? fallback)
  }

  return {
    notifications,
    success,
    error,
    warning,
    info,
    dismiss,
    fromApiError,
    NotificationType,
  }
}
