<script setup lang="ts">
import type { ToggleEmits } from 'reka-ui'
import type { ToggleProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { Toggle, useForwardPropsEmits } from 'reka-ui'
import { cn } from '../../lib/utils'
import { toggleVariants } from './index'

const props = withDefaults(defineProps<ToggleProps>(), {
  variant: 'default',
  size: 'default',
  disabled: false,
  glass: false,
})
const emits = defineEmits<ToggleEmits>()

const delegatedProps = reactiveOmit(props, 'class', 'variant', 'size', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <Toggle
    v-slot="slotProps"
    data-slot="toggle"
    data-elf-corner="flat"
    :data-variant="props.variant"
    :data-size="props.size"
    :data-glass="props.glass ? '' : undefined"
    v-bind="forwarded"
    :class="cn(toggleVariants({ variant: props.variant, size: props.size, glass: props.glass }), props.class)"
  >
    <slot v-bind="slotProps" />
  </Toggle>
</template>
