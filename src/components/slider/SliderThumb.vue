<script setup lang="ts">
import type { SliderThumbProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { SliderThumb, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<SliderThumbProps>()
const delegatedProps = reactiveOmit(props, 'class')
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <!-- The ::after layer widens the pointer target to at least 24px (WCAG 2.2 target size) for every thumb size. -->
  <SliderThumb
    data-slot="slider-thumb"
    v-bind="forwarded"
    :class="cn(
      'block size-(--slider-thumb) rounded-(--elf-radius-pill) border-2 border-(--slider-color) bg-background shadow-sm group-data-[glass]/slider:bg-(color:--elf-glass-bg) group-data-[glass]/slider:shadow-(--elf-glass-highlight) group-data-[glass]/slider:backdrop-blur-(--elf-glass-blur) group-data-[glass]/slider:backdrop-saturate-150 outline-none after:absolute after:-inset-2 after:content-[\'\'] hover:ring-3 hover:ring-ring/30 focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:transition-[box-shadow] forced-colors:border-[Highlight] forced-colors:bg-[Canvas] data-[disabled]:pointer-events-none',
      props.class,
    )"
  />
</template>
