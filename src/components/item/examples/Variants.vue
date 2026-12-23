<script setup lang="ts">
import { ElfItem, ElfItemContent, ElfItemDescription, ElfItemTitle } from '@xouyi/elfui'

const variants = ['default', 'outline', 'muted'] as const
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-3">
    <ElfItem v-for="variant in variants" :key="variant" :variant="variant">
      <ElfItemContent>
        <ElfItemTitle>Variant {{ variant }}</ElfItemTitle>
        <ElfItemDescription>Saturday club ride, 40 km along the coast.</ElfItemDescription>
      </ElfItemContent>
    </ElfItem>
  </div>
</template>
