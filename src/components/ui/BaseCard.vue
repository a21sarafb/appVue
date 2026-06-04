<script setup lang="ts">
  interface Props {
    padding?: boolean
    hover?: boolean
  }

  withDefaults(defineProps<Props>(), {
    padding: true,
    hover: false,
  })
</script>

<template>
  <div
    class="bg-white rounded-xl border border-slate-100 shadow-card"
    :class="[
      padding ? 'p-5' : '',
      hover ? 'hover:shadow-elevated transition-shadow duration-200 cursor-pointer' : '',
    ]"
  >
    <slot />
  </div>
</template>
