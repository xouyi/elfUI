<script setup lang="ts">
import { ElfCarousel, ElfCarouselContent, ElfCarouselItem, ElfCarouselNext, ElfCarouselPrevious } from '@xouyi/elfui'

const notes = ['Trail briefing', 'Group warm-up', 'Gear checklist', 'Route planning']
</script>

<template>
  <ElfCarousel orientation="vertical" class="w-full max-w-xs" label="Weekend schedule" :opts="{ align: 'start' }">
    <ElfCarouselContent class="h-48">
      <ElfCarouselItem v-for="note in notes" :key="note" class="basis-1/2">
        <div class="flex h-full items-center justify-center rounded-md border bg-card p-4 text-center font-semibold text-card-foreground">
          {{ note }}
        </div>
      </ElfCarouselItem>
    </ElfCarouselContent>
    <ElfCarouselPrevious />
    <ElfCarouselNext />
  </ElfCarousel>
</template>
