<script setup lang="ts">
  interface Props {
    open: boolean
    title?: string
    size?: 'sm' | 'md' | 'lg' | 'xl'
  }

  withDefaults(defineProps<Props>(), {
    size: 'md',
  })

  const emit = defineEmits<{
    (e: 'close'): void
  }>()

  const sizeClasses: Record<string, string> = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @click.self="emit('close')"
      >
        <!-- Overlay -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="emit('close')" />

        <!-- Panel -->
        <div
          class="relative bg-white rounded-2xl shadow-2xl w-full overflow-hidden"
          :class="sizeClasses[size]"
        >
          <!-- Header -->
          <div
            v-if="title"
            class="flex items-center justify-between px-6 py-4 border-b border-slate-100"
          >
            <h2 class="text-base font-semibold text-slate-900">{{ title }}</h2>
            <button
              class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              @click="emit('close')"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              >
                <path d="M2 2l12 12M14 2L2 14" />
              </svg>
            </button>
          </div>

          <!-- Content -->
          <div class="overflow-y-auto max-h-[80vh]">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
  .modal-enter-active,
  .modal-leave-active {
    transition: all 0.2s ease;
  }
  .modal-enter-from,
  .modal-leave-to {
    opacity: 0;
    transform: scale(0.95);
  }
</style>
