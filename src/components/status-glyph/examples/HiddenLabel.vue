<script setup lang="ts">
import { ElfStatusGlyph } from '@xouyi/elfui'
</script>

<template>
  <p class="flex flex-wrap items-center gap-2 text-sm">
    <span>Reception tablet 3</span>
    <ElfStatusGlyph status="error" label="Offline" hide-label />
    <span class="text-muted-foreground">(the glyph alone is read as "Offline" by screen readers)</span>
  </p>
</template>
