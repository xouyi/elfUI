<script setup lang="ts">
import type { SelectTriggerProps } from './index'
import { ChevronDown } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { SelectIcon, SelectTrigger, useForwardProps } from 'reka-ui'
import { computed } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { selectTriggerVariants } from './index'

const props = withDefaults(defineProps<SelectTriggerProps>(), {
  size: 'default',
  variant: 'default',
  glass: false,
})
const delegatedProps = reactiveOmit(props, 'class', 'size', 'variant', 'invalid', 'glass')
const forwardedProps = useForwardProps(delegatedProps)
// The underline variant has no surface, so there is nothing to frost.
const glass = computed(() => props.glass && props.variant !== 'underline')
</script>

<template>
  <SelectTrigger
    data-slot="select-trigger"
    data-elf-corner="flat"
    :data-size="props.size"
    :data-variant="props.variant !== 'default' ? props.variant : undefined"
    :data-glass="glass ? '' : undefined"
    v-bind="forwardedProps"
    :aria-invalid="props.invalid ? 'true' : undefined"
    :class="cn(selectTriggerVariants({ size: props.size, variant: props.variant }), glass && glassClasses, props.class)"
  >
    <slot />
    <SelectIcon as-child>
      <ChevronDown class="size-4 text-muted-foreground" />
    </SelectIcon>
  </SelectTrigger>
</template>
