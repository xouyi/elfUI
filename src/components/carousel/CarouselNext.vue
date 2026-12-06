<script setup lang="ts">
import type { CarouselNextProps } from './index'
import { ChevronDown, ChevronRight } from '@lucide/vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Button } from '../button'
import { useCarousel } from './context'

const props = withDefaults(defineProps<CarouselNextProps>(), {
  variant: 'outline',
  size: 'icon',
})

const carousel = useCarousel()
const { t } = useElfLocale()
</script>

<template>
  <Button
    data-slot="carousel-next"
    type="button"
    :variant="props.variant"
    :size="props.size"
    :glass="carousel.glass.value"
    :aria-label="props.label ?? t('nextSlide')"
    :disabled="!carousel.canScrollNext.value"
    :class="cn(
      'absolute z-10 size-8',
      carousel.orientation.value === 'horizontal' ? 'end-2 top-1/2 -translate-y-1/2' : 'bottom-2 left-1/2 -translate-x-1/2',
      props.class,
    )"
    @click="carousel.scrollNext()"
  >
    <ChevronDown v-if="carousel.orientation.value === 'vertical'" aria-hidden="true" />
    <ChevronRight v-else aria-hidden="true" class="rtl:rotate-180" />
  </Button>
</template>
