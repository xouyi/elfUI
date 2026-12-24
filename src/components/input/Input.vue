<script setup lang="ts">
import type { InputProps } from './index'
import { useVModel } from '@vueuse/core'
import { computed } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'
import { inputVariants } from './index'

const props = withDefaults(defineProps<InputProps>(), {
  variant: 'default',
  size: 'default',
  glass: false,
  invalid: false,
})

const emits = defineEmits<{
  /** Emitted with the new value whenever the user edits the input. */
  (e: 'update:modelValue', payload: string | number): void
}>()

// Inside an ElfField the input also reports the field's invalid state.
const field = useFieldContext()
const invalid = computed(() => props.invalid || Boolean(field?.invalid.value))
// The underline variant has no surface, so there is nothing to frost.
const glass = computed(() => props.glass && props.variant !== 'underline')

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
})
</script>

<template>
  <input
    v-model="modelValue"
    data-slot="input"
    data-elf-corner="flat"
    :data-variant="props.variant !== 'default' ? props.variant : undefined"
    :data-size="props.size !== 'default' ? props.size : undefined"
    :data-glass="glass ? '' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
    :class="cn(
      inputVariants({ size: props.size, variant: props.variant }),
      glass && glassClasses,
      props.class,
    )"
  >
</template>
