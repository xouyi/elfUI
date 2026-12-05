<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { cn } from '../../lib/utils'
import { useCarousel } from './context'

const props = defineProps<{
  /** Classes for the slide track. Use them for the gap (`-ml-4` with `pl-4` on items) and, in a vertical carousel, the height (`h-72`). */
  class?: HTMLAttributes['class']
  /** Classes for the clipping viewport element. */
  viewportClass?: HTMLAttributes['class']
}>()

const carousel = useCarousel()
const viewport = useTemplateRef<HTMLElement>('viewport')

onMounted(() => carousel.setViewport(viewport.value ?? undefined))
onBeforeUnmount(() => carousel.setViewport(undefined))
</script>

<template>
  <div ref="viewport" data-slot="carousel-viewport" :class="cn('overflow-hidden', props.viewportClass)">
    <div
      data-slot="carousel-content"
      :aria-live="carousel.autoplaying.value ? 'off' : 'polite'"
      :class="cn('flex', carousel.orientation.value === 'horizontal' ? '-ml-4' : '-mt-4 flex-col', props.class)"
    >
      <slot />
    </div>
  </div>
</template>
