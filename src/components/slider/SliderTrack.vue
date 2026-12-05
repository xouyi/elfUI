<script setup lang="ts">
import type { SliderTrackProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { SliderTrack, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<SliderTrackProps>()
const delegatedProps = reactiveOmit(props, 'class')
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <SliderTrack
    data-slot="slider-track"
    v-bind="forwarded"
    :class="cn(
      'relative grow overflow-hidden rounded-(--elf-radius-pill) bg-secondary group-data-[glass]/slider:bg-(color:--elf-glass-bg) group-data-[glass]/slider:inset-ring group-data-[glass]/slider:inset-ring-(color:--elf-glass-border) group-data-[glass]/slider:backdrop-blur-(--elf-glass-blur) group-data-[glass]/slider:backdrop-saturate-150 forced-colors:border forced-colors:border-[GrayText] forced-colors:bg-[Canvas] data-[orientation=horizontal]:h-(--slider-track) data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-(--slider-track)',
      props.class,
    )"
  >
    <slot />
  </SliderTrack>
</template>
