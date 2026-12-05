<script setup lang="ts">
import { ElfRating } from '@xouyi/elfui'
</script>

<template>
  <div class="grid gap-3">
    <ElfRating size="sm" :default-value="2" aria-label="Small rating" />
    <ElfRating :default-value="3" aria-label="Default rating" />
    <ElfRating size="lg" :default-value="4" aria-label="Large rating" />
  </div>
</template>
