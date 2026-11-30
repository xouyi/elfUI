<script setup lang="ts">
import type { SliderRangeProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { SliderRange, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<SliderRangeProps>()
const delegatedProps = reactiveOmit(props, 'class')
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <SliderRange
    data-slot="slider-range"
    v-bind="forwarded"
    :class="cn(
      'absolute bg-(--slider-color) forced-colors:bg-[Highlight] data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full',
      props.class,
    )"
  />
</template>
