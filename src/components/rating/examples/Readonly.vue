<script setup lang="ts">
import { ElfRating } from '@xouyi/elfui'
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <ElfRating :model-value="3.7" readonly size="sm" aria-label="Average rating" />
    <span class="text-sm text-muted-foreground tabular-nums">3.7 average from 42 reviews</span>
  </div>
</template>
