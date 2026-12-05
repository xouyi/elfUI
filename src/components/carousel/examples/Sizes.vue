<script setup lang="ts">
import { ElfCarousel, ElfCarouselContent, ElfCarouselItem, ElfCarouselNext, ElfCarouselPrevious } from '@xouyi/elfui'

const matches = Array.from({ length: 8 }, (_, i) => `Match ${i + 1}`)
</script>

<template>
  <ElfCarousel class="w-full max-w-md" label="Qualification matches" :opts="{ align: 'start' }">
    <ElfCarouselContent>
      <ElfCarouselItem v-for="match in matches" :key="match" class="basis-1/2 sm:basis-1/3">
        <div class="flex aspect-square items-center justify-center rounded-md border bg-card p-2 text-center text-lg font-semibold text-card-foreground">
          {{ match }}
        </div>
      </ElfCarouselItem>
    </ElfCarouselContent>
    <ElfCarouselPrevious />
    <ElfCarouselNext />
  </ElfCarousel>
</template>
