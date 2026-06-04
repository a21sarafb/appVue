<script setup lang="ts">
  import type { Notification } from '@/types'
  import { NotificationType } from '@/types'

  interface Props {
    notifications: Notification[]
  }

  interface Emits {
    (e: 'dismiss', id: string): void
  }

  defineProps<Props>()
  defineEmits<Emits>()

  function iconFor(type: NotificationType): string {
    switch (type) {
      case NotificationType.SUCCESS:
        return 'check'
      case NotificationType.ERROR:
        return 'x-circle'
      case NotificationType.WARNING:
        return 'alert'
      case NotificationType.INFO:
        return 'info'
    }
  }

  function colorFor(type: NotificationType): string {
    switch (type) {
      case NotificationType.SUCCESS:
        return 'bg-emerald-50 border-emerald-200 text-emerald-800'
      case NotificationType.ERROR:
        return 'bg-red-50 border-red-200 text-red-800'
      case NotificationType.WARNING:
        return 'bg-amber-50 border-amber-200 text-amber-800'
      case NotificationType.INFO:
        return 'bg-blue-50 border-blue-200 text-blue-800'
    }
  }

  function iconColorFor(type: NotificationType): string {
    switch (type) {
      case NotificationType.SUCCESS:
        return 'text-emerald-500'
      case NotificationType.ERROR:
        return 'text-red-500'
      case NotificationType.WARNING:
        return 'text-amber-500'
      case NotificationType.INFO:
        return 'text-blue-500'
    }
  }
</script>

<template>
  <div class="fixed top-4 right-4 z-[9999] flex flex-col gap-2 w-80 pointer-events-none">
    <TransitionGroup name="notif" tag="div" class="flex flex-col gap-2">
      <div
        v-for="notif in notifications"
        :key="notif.id"
        class="pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-elevated animate-fade-in"
        :class="colorFor(notif.type)"
      >
        <!-- Icon -->
        <span class="mt-0.5 flex-shrink-0" :class="iconColorFor(notif.type)">
          <svg
            v-if="iconFor(notif.type) === 'check'"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <circle cx="8" cy="8" r="7" />
            <path d="M5 8l2 2 4-4" />
          </svg>
          <svg
            v-else-if="iconFor(notif.type) === 'x-circle'"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <circle cx="8" cy="8" r="7" />
            <path d="M6 6l4 4M10 6l-4 4" />
          </svg>
          <svg
            v-else-if="iconFor(notif.type) === 'alert'"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M8 1L1 14h14L8 1z" />
            <path d="M8 6v3M8 11v1" />
          </svg>
          <svg
            v-else
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <circle cx="8" cy="8" r="7" />
            <path d="M8 7v4M8 5v1" />
          </svg>
        </span>

        <!-- Content -->
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold leading-tight">{{ notif.title }}</p>
          <p v-if="notif.message" class="text-xs mt-0.5 opacity-80">{{ notif.message }}</p>
        </div>

        <!-- Dismiss -->
        <button
          class="flex-shrink-0 p-0.5 rounded opacity-60 hover:opacity-100 transition-opacity"
          @click="$emit('dismiss', notif.id)"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M2 2l8 8M10 2l-8 8" />
          </svg>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
  .notif-enter-active,
  .notif-leave-active {
    transition: all 0.3s ease;
  }
  .notif-enter-from {
    opacity: 0;
    transform: translateX(100%);
  }
  .notif-leave-to {
    opacity: 0;
    transform: translateX(100%);
  }
</style>
