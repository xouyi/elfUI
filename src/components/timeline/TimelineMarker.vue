<script setup lang="ts">
import type { TimelineMarkerProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { timelineMarkerVariants } from './index'

const props = withDefaults(defineProps<TimelineMarkerProps>(), { as: 'span', variant: 'default' })
</script>

<template>
  <Primitive
    data-slot="timeline-marker"
    aria-hidden="true"
    :as="props.as"
    :as-child="props.asChild"
    :data-variant="props.variant"
    :class="cn(timelineMarkerVariants({ variant: props.variant }), props.class)"
  >
    <slot>
      <span class="size-2 rounded-(--elf-radius-pill) bg-current" />
    </slot>
  </Primitive>
</template>
