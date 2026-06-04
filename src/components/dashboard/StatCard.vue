<script setup lang="ts">
  interface Props {
    label: string
    value: string | number
    subtext?: string
    color?: string
  }

  withDefaults(defineProps<Props>(), {
    color: '#6366f1',
  })
</script>

<template>
  <div class="bg-white rounded-xl border border-slate-100 shadow-card p-5 flex flex-col gap-3">
    <div class="flex items-center justify-between">
      <p class="text-sm font-medium text-slate-500">{{ label }}</p>
      <div
        class="w-8 h-8 rounded-lg flex items-center justify-center"
        :style="{ backgroundColor: color + '20' }"
      >
        <div class="w-3 h-3 rounded-full" :style="{ backgroundColor: color }"></div>
      </div>
    </div>
    <div>
      <p class="text-2xl font-bold text-slate-900">{{ value }}</p>
      <p v-if="subtext" class="text-xs text-slate-500 mt-1">{{ subtext }}</p>
    </div>
  </div>
</template>
