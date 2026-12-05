<script setup lang="ts">
import { ElfCarousel, ElfCarouselContent, ElfCarouselDots, ElfCarouselItem, ElfCarouselNext, ElfCarouselPrevious } from '@xouyi/elfui'

const slides = ['Pit', 'Field', 'Stands']
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfCarousel glass class="mx-auto max-w-xs" label="Event photos">
      <ElfCarouselContent>
        <ElfCarouselItem v-for="slide in slides" :key="slide">
          <div class="flex aspect-video items-center justify-center rounded-md bg-card text-2xl font-semibold text-card-foreground">
            {{ slide }}
          </div>
        </ElfCarouselItem>
      </ElfCarouselContent>
      <ElfCarouselPrevious />
      <ElfCarouselNext />
      <ElfCarouselDots />
    </ElfCarousel>
  </div>
</template>
