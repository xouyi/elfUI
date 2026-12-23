<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import { ElfButton, ElfButtonGroup } from '@xouyi/elfui'
</script>

<template>
  <ElfButtonGroup aria-label="Ride log pages">
    <ElfButtonGroup aria-label="Page numbers">
      <ElfButton variant="outline" size="sm">
        1
      </ElfButton>
      <ElfButton variant="outline" size="sm">
        2
      </ElfButton>
    </ElfButtonGroup>
    <ElfButtonGroup aria-label="Step through pages">
      <ElfButton variant="outline" size="icon" aria-label="Previous page">
        <ChevronLeft />
      </ElfButton>
      <ElfButton variant="outline" size="icon" aria-label="Next page">
        <ChevronRight />
      </ElfButton>
    </ElfButtonGroup>
  </ElfButtonGroup>
</template>
