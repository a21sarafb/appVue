<script setup lang="ts">
  interface Props {
    page: number
    totalPages: number
    pageNumbers: (number | '...')[]
    from: number
    to: number
    total: number
  }

  defineProps<Props>()
  const emit = defineEmits<{
    (e: 'go-to', page: number): void
    (e: 'prev'): void
    (e: 'next'): void
  }>()
</script>

<template>
  <div class="flex items-center justify-between gap-4">
    <p class="text-sm text-slate-500">Showing {{ from }}–{{ to }} of {{ total }}</p>
    <div class="flex items-center gap-1">
      <button
        class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        :disabled="page === 1"
        @click="emit('prev')"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        >
          <path d="M10 3L5 8l5 5" />
        </svg>
      </button>

      <template v-for="(p, i) in pageNumbers" :key="i">
        <button
          v-if="p !== '...'"
          class="w-8 h-8 rounded-lg text-sm font-medium transition-colors"
          :class="p === page ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100'"
          @click="emit('go-to', p as number)"
        >
          {{ p }}
        </button>
        <span v-else class="w-8 h-8 flex items-center justify-center text-slate-400 text-sm"
          >…</span
        >
      </template>

      <button
        class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        :disabled="page === totalPages"
        @click="emit('next')"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        >
          <path d="M6 3l5 5-5 5" />
        </svg>
      </button>
    </div>
  </div>
</template>
