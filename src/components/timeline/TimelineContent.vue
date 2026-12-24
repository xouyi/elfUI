<script setup lang="ts">
import type { TimelineContentProps } from './index'
import { Primitive } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { timelineContentClass } from './index'

const props = withDefaults(defineProps<TimelineContentProps>(), { as: 'div', card: false, glass: false })
</script>

<template>
  <Primitive
    data-slot="timeline-content"
    :data-elf-corner="props.card || props.glass ? 'sm' : undefined"
    :as="props.as"
    :as-child="props.asChild"
    :data-glass="props.glass ? '' : undefined"
    :class="cn(
      timelineContentClass,
      (props.card || props.glass) && 'self-start rounded-md border border-border bg-card p-3 text-card-foreground group-data-[orientation=vertical]/timeline:mb-6 group-data-[orientation=vertical]/timeline:pb-3 group-last/timeline-item:mb-0 group-last/timeline-item:pb-3',
      props.glass && glassClasses,
      props.class,
    )"
  >
    <slot />
  </Primitive>
</template>
