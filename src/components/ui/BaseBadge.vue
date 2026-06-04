<script setup lang="ts">
  interface Props {
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'purple'
    size?: 'sm' | 'md'
  }

  withDefaults(defineProps<Props>(), {
    variant: 'default',
    size: 'md',
  })

  const variantClasses: Record<string, string> = {
    default: 'bg-slate-100 text-slate-700',
    success: 'bg-emerald-100 text-emerald-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    purple: 'bg-violet-100 text-violet-700',
  }
</script>

<template>
  <span
    class="inline-flex items-center font-medium rounded-full"
    :class="[
      variantClasses[variant],
      size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1',
    ]"
  >
    <slot />
  </span>
</template>
