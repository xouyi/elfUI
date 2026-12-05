<script setup lang="ts">
import { ElfCarousel, ElfCarouselContent, ElfCarouselDots, ElfCarouselItem, ElfCarouselNext, ElfCarouselPrevious } from '@xouyi/elfui'

const slides = ['Design', 'Build', 'Wire', 'Program']
</script>

<template>
  <ElfCarousel class="w-full max-w-xs" label="Build season phases" :opts="{ loop: true }">
    <ElfCarouselContent>
      <ElfCarouselItem v-for="slide in slides" :key="slide">
        <div class="flex aspect-video items-center justify-center rounded-md border bg-card text-2xl font-semibold text-card-foreground">
          {{ slide }}
        </div>
      </ElfCarouselItem>
    </ElfCarouselContent>
    <ElfCarouselPrevious />
    <ElfCarouselNext />
    <ElfCarouselDots />
  </ElfCarousel>
</template>
