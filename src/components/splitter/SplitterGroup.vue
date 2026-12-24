<script setup lang="ts">
import type { SplitterGroupEmits } from 'reka-ui'
import type { SplitterGroupProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { SplitterGroup, useForwardPropsEmits } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<SplitterGroupProps>(), {
  glass: false,
})
const emits = defineEmits<SplitterGroupEmits>()

const delegatedProps = reactiveOmit(props, 'class', 'glass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SplitterGroup
    v-slot="slotProps"
    data-slot="splitter-group"
    data-elf-corner="md"
    :data-glass="props.glass ? '' : undefined"
    v-bind="forwarded"
    :class="cn('rounded-md border border-border', props.glass && glassClasses, props.class)"
  >
    <slot v-bind="slotProps" />
  </SplitterGroup>
</template>
