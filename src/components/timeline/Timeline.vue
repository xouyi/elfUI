<script setup lang="ts">
import type { TimelineProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { timelineVariants } from './index'

const props = withDefaults(defineProps<TimelineProps>(), {
  as: 'ol',
  orientation: 'vertical',
  align: 'left',
})
</script>

<template>
  <Primitive
    data-slot="timeline"
    :as="props.as"
    :as-child="props.asChild"
    :data-orientation="props.orientation"
    :data-align="props.orientation === 'vertical' ? props.align : 'left'"
    :class="cn(timelineVariants({ orientation: props.orientation, align: props.align }), props.class)"
  >
    <slot />
  </Primitive>
</template>
