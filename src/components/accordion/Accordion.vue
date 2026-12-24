<script setup lang="ts">
import type { AccordionProps } from './index'
import type { AccordionRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { AccordionRoot, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

const props = defineProps<AccordionProps>()
const emits = defineEmits<AccordionRootEmits>()

const delegatedProps = reactiveOmit(props, 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <AccordionRoot
    v-slot="slotProps"
    data-slot="accordion"
    :data-elf-corner="props.glass ? 'md' : undefined"
    :data-glass="props.glass ? '' : undefined"
    v-bind="forwarded"
    :class="cn(props.glass && [glassClasses, 'rounded-lg px-4'], props.class)"
  >
    <slot v-bind="slotProps" />
  </AccordionRoot>
</template>
