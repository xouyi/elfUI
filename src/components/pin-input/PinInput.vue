<script setup lang="ts">
import type { PinInputProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { PinInputRoot, useForwardPropsEmits } from 'reka-ui'
import { computed, provide, useAttrs } from 'vue'
import { cn } from '../../lib/utils'
import { pinInputContextKey } from './context'
import PinInputGroup from './PinInputGroup.vue'
import PinInputSlot from './PinInputSlot.vue'

// `aria-invalid` belongs on the slots, not on the group around them.
defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<PinInputProps>(), {
  length: 6,
  type: 'text',
  mask: false,
  otp: false,
  disabled: false,
  invalid: false,
  glass: false,
  required: false,
})
const emits = defineEmits<{
  /** Emitted with the entries whenever a slot changes. */
  'update:modelValue': [value: Array<string | number>]
  /** Emitted with the entries once every slot is filled. */
  'complete': [value: Array<string | number>]
}>()

const attrs = useAttrs()
const invalid = computed(() => props.invalid || attrs['aria-invalid'] === 'true' || attrs['aria-invalid'] === true)
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([key]) => key !== 'aria-invalid')))
provide(pinInputContextKey, { glass: () => props.glass, invalid: () => invalid.value })

const delegatedProps = reactiveOmit(props, 'class', 'length', 'glass', 'invalid')
const forwarded = useForwardPropsEmits(delegatedProps, emits as never)
// Reka types the value per `type` (strings or numbers); the union prop is forwarded as one bag.
const bound = computed<Record<string, unknown>>(() => ({ ...rootAttrs.value, ...forwarded.value }))
</script>

<template>
  <PinInputRoot
    v-slot="slotProps"
    data-slot="pin-input"
    role="group"
    v-bind="bound"
    :class="cn('flex w-fit items-center gap-2', props.class)"
  >
    <slot v-bind="slotProps">
      <PinInputGroup>
        <PinInputSlot v-for="index in props.length" :key="index" :index="index - 1" />
      </PinInputGroup>
    </slot>
  </PinInputRoot>
</template>
