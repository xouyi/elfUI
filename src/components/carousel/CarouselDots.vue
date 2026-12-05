<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { useCarousel } from './context'

const props = defineProps<{
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>()

const carousel = useCarousel()
const { t } = useElfLocale()
const dots = computed(() => Array.from({ length: carousel.snapCount.value }, (_, i) => i))
</script>

<template>
  <div
    v-if="dots.length > 1"
    data-slot="carousel-dots"
    role="group"
    :data-glass="carousel.glass.value ? '' : undefined"
    :class="cn(
      'mt-3 flex items-center justify-center',
      carousel.orientation.value === 'vertical' && 'absolute top-1/2 right-2 mt-0 -translate-y-1/2 flex-col',
      carousel.glass.value && [glassClasses, 'mx-auto w-fit px-1 py-0.5'],
      props.class,
    )"
  >
    <button
      v-for="index in dots"
      :key="index"
      type="button"
      data-slot="carousel-dot"
      :aria-label="t('slideOf', { index: index + 1, count: dots.length })"
      :aria-current="index === carousel.selectedIndex.value ? 'true' : undefined"
      :data-state="index === carousel.selectedIndex.value ? 'active' : 'inactive'"
      class="group grid size-6 place-items-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      @click="carousel.scrollTo(index)"
    >
      <span
        aria-hidden="true"
        class="size-2.5 rounded-full border border-muted-foreground transition-colors group-data-[state=active]:border-primary group-data-[state=active]:bg-primary motion-reduce:transition-none"
      />
    </button>
  </div>
</template>
