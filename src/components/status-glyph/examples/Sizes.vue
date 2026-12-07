<script setup lang="ts">
import { ElfStatusGlyph } from '@xouyi/elfui'
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
    <ElfStatusGlyph status="warning" label="Small" size="sm" />
    <ElfStatusGlyph status="warning" label="Default" />
    <ElfStatusGlyph status="warning" label="Large" size="lg" />
  </div>
</template>
