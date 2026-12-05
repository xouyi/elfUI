<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed, onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { useCarousel } from './context'

const props = defineProps<{
  /** Accessible name of the slide. Defaults to the locale message `slideOf` ("Slide 2 of 5"). */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. Set the width with `basis-*` (`basis-1/3`, `md:basis-1/2`). */
  class?: HTMLAttributes['class']
}>()

const carousel = useCarousel()
const { t } = useElfLocale()
const el = useTemplateRef<HTMLElement>('el')

onMounted(() => el.value && carousel.registerSlide(el.value))
onBeforeUnmount(() => el.value && carousel.unregisterSlide(el.value))

const name = computed(() => {
  if (props.label)
    return props.label
  const index = el.value ? carousel.slides.value.indexOf(el.value) : -1
  return index < 0 ? undefined : t('slideOf', { index: index + 1, count: carousel.slides.value.length })
})
</script>

<template>
  <div
    ref="el"
    data-slot="carousel-item"
    role="group"
    aria-roledescription="slide"
    :aria-label="name"
    :class="cn('min-w-0 shrink-0 grow-0 basis-full', carousel.orientation.value === 'horizontal' ? 'pl-4' : 'pt-4', props.class)"
  >
    <slot />
  </div>
</template>
