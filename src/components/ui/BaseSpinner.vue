<script setup lang="ts">
  interface Props {
    size?: 'sm' | 'md' | 'lg'
  }

  withDefaults(defineProps<Props>(), { size: 'md' })

  const sizeClasses: Record<string, string> = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
  }
</script>

<template>
  <div
    class="animate-spin rounded-full border-primary-600 border-t-transparent"
    :class="sizeClasses[size]"
  />
</template>
