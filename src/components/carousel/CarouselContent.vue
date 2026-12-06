<script setup lang="ts">
import type { CarouselContentProps } from './index'
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { cn } from '../../lib/utils'
import { useCarousel } from './context'

const props = defineProps<CarouselContentProps>()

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
