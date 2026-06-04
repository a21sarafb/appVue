import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Notification } from '@/types'
import { NotificationType } from '@/types'
import { generateId } from '@/utils/string.utils'

export const useUiStore = defineStore('ui', () => {
  // --- State ---
  const notifications = ref<Notification[]>([])
  const isSidebarOpen = ref(true)
  const isSidebarCollapsed = ref(false)
  const isGlobalLoading = ref(false)
  const modalStack = ref<{ id: string; component: string; props: Record<string, unknown> }[]>([])

  // --- Getters ---
  const activeNotifications = computed(() =>
    notifications.value.filter((n) => Date.now() - n.createdAt < (n.duration ?? 5000) + 500)
  )
  const topModal = computed(() => modalStack.value[modalStack.value.length - 1] ?? null)
  const hasModal = computed(() => modalStack.value.length > 0)

  // --- Actions ---
  function notify(
    type: NotificationType,
    title: string,
    message?: string,
    duration = 4500
  ): string {
    const id = generateId()
    const notification: Notification = {
      id,
      type,
      title,
      message,
      duration,
      createdAt: Date.now(),
    }
    notifications.value.push(notification)
    setTimeout(() => removeNotification(id), duration)
    return id
  }

  function notifySuccess(title: string, message?: string): string {
    return notify(NotificationType.SUCCESS, title, message)
  }

  function notifyError(title: string, message?: string): string {
    return notify(NotificationType.ERROR, title, message, 6000)
  }

  function notifyWarning(title: string, message?: string): string {
    return notify(NotificationType.WARNING, title, message)
  }

  function notifyInfo(title: string, message?: string): string {
    return notify(NotificationType.INFO, title, message)
  }

  function removeNotification(id: string): void {
    const index = notifications.value.findIndex((n) => n.id === id)
    if (index !== -1) notifications.value.splice(index, 1)
  }

  function clearNotifications(): void {
    notifications.value = []
  }

  function toggleSidebar(): void {
    isSidebarOpen.value = !isSidebarOpen.value
  }

  function collapseSidebar(): void {
    isSidebarCollapsed.value = !isSidebarCollapsed.value
  }

  function setGlobalLoading(loading: boolean): void {
    isGlobalLoading.value = loading
  }

  function openModal(component: string, props: Record<string, unknown> = {}): string {
    const id = generateId()
    modalStack.value.push({ id, component, props })
    return id
  }

  function closeModal(id?: string): void {
    if (id) {
      const index = modalStack.value.findIndex((m) => m.id === id)
      if (index !== -1) modalStack.value.splice(index, 1)
    } else {
      modalStack.value.pop()
    }
  }

  function closeAllModals(): void {
    modalStack.value = []
  }

  return {
    // State
    notifications,
    isSidebarOpen,
    isSidebarCollapsed,
    isGlobalLoading,
    modalStack,
    // Getters
    activeNotifications,
    topModal,
    hasModal,
    // Actions
    notify,
    notifySuccess,
    notifyError,
    notifyWarning,
    notifyInfo,
    removeNotification,
    clearNotifications,
    toggleSidebar,
    collapseSidebar,
    setGlobalLoading,
    openModal,
    closeModal,
    closeAllModals,
  }
})
