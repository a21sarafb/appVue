<script setup lang="ts">
  import { computed } from 'vue'

  interface Props {
    title: string
    data: { label: string; value: number; color: string }[]
  }

  const props = defineProps<Props>()

  const total = computed(() => props.data.reduce((sum, d) => sum + d.value, 0))

  function barWidth(value: number): string {
    if (total.value === 0) return '0%'
    return `${Math.round((value / total.value) * 100)}%`
  }
</script>

<template>
  <div class="bg-white rounded-xl border border-slate-100 shadow-card p-5">
    <h3 class="text-sm font-semibold text-slate-700 mb-4">{{ title }}</h3>
    <div class="space-y-3">
      <div v-for="item in data" :key="item.label" class="flex items-center gap-3">
        <p class="text-xs text-slate-500 w-20 flex-shrink-0 text-right">{{ item.label }}</p>
        <div class="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            class="h-2 rounded-full transition-all duration-500"
            :style="{ width: barWidth(item.value), backgroundColor: item.color }"
          />
        </div>
        <p class="text-xs font-semibold text-slate-700 w-8 text-right">{{ item.value }}</p>
      </div>
    </div>
  </div>
</template>
