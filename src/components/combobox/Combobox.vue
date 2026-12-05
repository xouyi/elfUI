<script setup lang="ts">
import type { ComboboxRootEmits, ComboboxRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxRoot, useForwardPropsEmits } from 'reka-ui'
import { computed } from 'vue'
import { useFieldContext } from '../field'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ComboboxRootProps & {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>(), {
  open: undefined,
  openOnClick: true,
  resetModelValueOnClear: true,
})
const emits = defineEmits<ComboboxRootEmits>()

// Inside an ElfField the combobox also reports the field's required state.
const field = useFieldContext()
const required = computed(() => props.required || Boolean(field?.required.value))

const delegatedProps = reactiveOmit(props, 'class', 'required')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <ComboboxRoot
    v-slot="slotProps"
    data-slot="combobox"
    v-bind="forwarded"
    :required="required"
    :class="cn('relative w-full', props.class)"
  >
    <slot v-bind="slotProps" />
  </ComboboxRoot>
</template>
