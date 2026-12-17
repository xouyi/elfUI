<script setup lang="ts">
import { ElfCarousel, ElfCarouselContent, ElfCarouselItem, ElfCarouselNext, ElfCarouselPrevious } from '@xouyi/elfui'

const slides = ['Frame', 'Wheels', 'Gears', 'Brakes', 'Saddle']
</script>

<template>
  <ElfCarousel class="w-full max-w-xs" label="Bike parts">
    <ElfCarouselContent>
      <ElfCarouselItem v-for="slide in slides" :key="slide">
        <div class="flex aspect-square items-center justify-center rounded-md border bg-card p-6 text-2xl font-semibold text-card-foreground">
          {{ slide }}
        </div>
      </ElfCarouselItem>
    </ElfCarouselContent>
    <ElfCarouselPrevious />
    <ElfCarouselNext />
  </ElfCarousel>
</template>
