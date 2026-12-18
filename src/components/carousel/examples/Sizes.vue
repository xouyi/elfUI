<script setup lang="ts">
import { ElfCarousel, ElfCarouselContent, ElfCarouselItem, ElfCarouselNext, ElfCarouselPrevious } from '@xouyi/elfui'

const stages = Array.from({ length: 8 }, (_, i) => `Stage ${i + 1}`)
</script>

<template>
  <ElfCarousel class="w-full max-w-md" label="Tour stages" :opts="{ align: 'start' }">
    <ElfCarouselContent>
      <ElfCarouselItem v-for="stage in stages" :key="stage" class="basis-1/2 sm:basis-1/3">
        <div class="flex aspect-square items-center justify-center rounded-md border bg-card p-2 text-center text-lg font-semibold text-card-foreground">
          {{ stage }}
        </div>
      </ElfCarouselItem>
    </ElfCarouselContent>
    <ElfCarouselPrevious />
    <ElfCarouselNext />
  </ElfCarousel>
</template>
