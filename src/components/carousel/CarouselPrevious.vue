<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { ButtonProps } from '../button'
import { ChevronLeft, ChevronUp } from '@lucide/vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Button } from '../button'
import { useCarousel } from './context'

const props = withDefaults(defineProps<{
  /** Accessible name. Defaults to the locale message `previousSlide`. */
  label?: string
  /** Button style. */
  variant?: ButtonProps['variant']
  /** Button size. */
  size?: ButtonProps['size']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>(), {
  variant: 'outline',
  size: 'icon',
})

const carousel = useCarousel()
const { t } = useElfLocale()
</script>

<template>
  <Button
    data-slot="carousel-previous"
    type="button"
    :variant="props.variant"
    :size="props.size"
    :glass="carousel.glass.value"
    :aria-label="props.label ?? t('previousSlide')"
    :disabled="!carousel.canScrollPrev.value"
    :class="cn(
      'absolute z-10 size-8',
      carousel.orientation.value === 'horizontal' ? 'start-2 top-1/2 -translate-y-1/2' : 'top-2 left-1/2 -translate-x-1/2',
      props.class,
    )"
    @click="carousel.scrollPrev()"
  >
    <ChevronUp v-if="carousel.orientation.value === 'vertical'" aria-hidden="true" />
    <ChevronLeft v-else aria-hidden="true" class="rtl:rotate-180" />
  </Button>
</template>
