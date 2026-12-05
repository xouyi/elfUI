<script setup lang="ts">
import type { TimelineConnectorProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { timelineConnectorClass } from './index'

const props = withDefaults(defineProps<TimelineConnectorProps>(), { as: 'span' })
</script>

<template>
  <Primitive data-slot="timeline-connector" aria-hidden="true" :as="props.as" :as-child="props.asChild" :class="cn(timelineConnectorClass, props.class)" />
</template>
