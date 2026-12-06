<script setup lang="ts">
import type { InputProps } from './index'
import { useVModel } from '@vueuse/core'
import { computed } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'

const props = defineProps<InputProps>()

const emits = defineEmits<{
  /** Emitted with the new value whenever the user edits the input. */
  (e: 'update:modelValue', payload: string | number): void
}>()

// Inside an ElfField the input also reports the field's invalid state.
const field = useFieldContext()
const invalid = computed(() => props.invalid || Boolean(field?.invalid.value))

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
})
</script>

<template>
  <input
    v-model="modelValue"
    data-slot="input"
    :data-glass="props.glass ? '' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
    :class="cn(
      'h-9 w-full min-w-0 rounded-md border border-field bg-field-bg px-3 py-1 text-base text-foreground transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
      'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/30',
      props.glass && glassClasses,
      props.class,
    )"
  >
</template>
