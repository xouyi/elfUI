<script setup lang="ts">
import type { TimelineTitleProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<TimelineTitleProps>(), { as: 'div' })
</script>

<template>
  <Primitive data-slot="timeline-title" :as="props.as" :as-child="props.asChild" :class="cn('leading-6 font-medium', props.class)">
    <slot />
  </Primitive>
</template>
