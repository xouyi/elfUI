<script setup lang="ts">
import { ElfStatusGlyph } from '@xouyi/elfui'
</script>

<template>
  <ul class="grid gap-2">
    <li><ElfStatusGlyph status="ok" /></li>
    <li><ElfStatusGlyph status="warning" /></li>
    <li><ElfStatusGlyph status="error" /></li>
    <li><ElfStatusGlyph status="info" /></li>
    <li><ElfStatusGlyph status="pending" /></li>
    <li><ElfStatusGlyph status="unknown" /></li>
  </ul>
</template>
