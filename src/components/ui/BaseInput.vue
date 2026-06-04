<script setup lang="ts">
  interface Props {
    modelValue: string | number
    label?: string
    placeholder?: string
    type?: string
    error?: string
    hint?: string
    disabled?: boolean
    required?: boolean
  }

  withDefaults(defineProps<Props>(), {
    type: 'text',
    disabled: false,
    required: false,
  })

  const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void
  }>()
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" class="text-sm font-medium text-slate-700">
      {{ label }} <span v-if="required" class="text-red-500">*</span>
    </label>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      class="w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50 disabled:bg-slate-50"
      :class="
        error ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-white hover:border-slate-300'
      "
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-slate-500">{{ hint }}</p>
  </div>
</template>
