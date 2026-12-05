<script setup lang="ts">
import type { SplitterPanelEmits } from 'reka-ui'
import type { SplitterPanelProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { SplitterPanel, useForwardPropsEmits } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<SplitterPanelProps>()
const emits = defineEmits<SplitterPanelEmits>()

const delegatedProps = reactiveOmit(props, 'class')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <SplitterPanel
    v-slot="slotProps"
    data-slot="splitter-panel"
    v-bind="forwarded"
    :class="cn('min-h-0 min-w-0 overflow-auto', props.class)"
  >
    <slot v-bind="slotProps" />
  </SplitterPanel>
</template>
