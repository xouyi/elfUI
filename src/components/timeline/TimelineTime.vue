<script setup lang="ts">
import type { TimelineTimeProps } from './index'
import { Primitive } from 'reka-ui'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<TimelineTimeProps>(), { as: 'time' })
const { locale } = useElfLocale()

const date = computed(() => {
  if (props.datetime === undefined) {
    return undefined
  }
  const value = props.datetime instanceof Date ? props.datetime : new Date(props.datetime)
  return Number.isNaN(value.getTime()) ? undefined : value
})
const iso = computed(() => (props.datetime instanceof Date ? date.value?.toISOString() : props.datetime))
const formatted = computed(() => (date.value ? new Intl.DateTimeFormat(locale.value.code, { dateStyle: 'medium' }).format(date.value) : undefined))
</script>

<template>
  <Primitive data-slot="timeline-time" :as="props.as" :as-child="props.asChild" :datetime="iso" :class="cn('block text-xs text-muted-foreground tabular-nums', props.class)">
    <slot>{{ formatted }}</slot>
  </Primitive>
</template>
