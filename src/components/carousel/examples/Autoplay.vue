<script setup lang="ts">
import type { CarouselApi } from '@xouyi/elfui'
import { Pause, Play } from '@lucide/vue'
import { ElfButton, ElfCarousel, ElfCarouselContent, ElfCarouselDots, ElfCarouselItem } from '@xouyi/elfui'
import Autoplay from 'embla-carousel-autoplay'
import { ref } from 'vue'

const slides = ['Welcome', 'Sponsors', 'Schedule', 'Awards']
const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Autoplay never starts for people who prefer reduced motion; a visible button always pauses and resumes it (WCAG 2.2.2).
const autoplay = Autoplay({ delay: 3000, playOnInit: !reduceMotion, stopOnInteraction: false, stopOnMouseEnter: true })
const playing = ref(!reduceMotion)
const api = ref<CarouselApi>()

function onInitApi(instance: CarouselApi) {
  api.value = instance
  playing.value = Boolean(instance.plugins().autoplay?.isPlaying())
  instance.on('autoplay:play', () => (playing.value = true))
  instance.on('autoplay:stop', () => (playing.value = false))
}

function toggle() {
  const plugin = api.value?.plugins().autoplay
  if (!plugin)
    return
  if (plugin.isPlaying())
    plugin.stop()
  else
    plugin.play()
}
</script>

<template>
  <div class="grid w-full max-w-xs gap-3">
    <ElfCarousel label="Event highlights" :opts="{ loop: true }" :plugins="[autoplay]" @init-api="onInitApi">
      <ElfCarouselContent>
        <ElfCarouselItem v-for="slide in slides" :key="slide">
          <div class="flex aspect-video items-center justify-center rounded-md border bg-card text-2xl font-semibold text-card-foreground">
            {{ slide }}
          </div>
        </ElfCarouselItem>
      </ElfCarouselContent>
      <ElfCarouselDots />
    </ElfCarousel>
    <ElfButton
      variant="outline"
      size="sm"
      class="justify-self-start"
      :aria-label="playing ? 'Pause slideshow' : 'Play slideshow'"
      @click="toggle"
    >
      <Pause v-if="playing" aria-hidden="true" />
      <Play v-else aria-hidden="true" />
      {{ playing ? 'Pause' : 'Play' }}
    </ElfButton>
  </div>
</template>
