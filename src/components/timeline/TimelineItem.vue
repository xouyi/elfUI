<script setup lang="ts">
import type { TimelineItemProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { timelineItemClass } from './index'

const props = withDefaults(defineProps<TimelineItemProps>(), { as: 'li' })
</script>

<template>
  <Primitive data-slot="timeline-item" :as="props.as" :as-child="props.asChild" :class="cn(timelineItemClass, props.class)">
    <slot />
  </Primitive>
</template>
