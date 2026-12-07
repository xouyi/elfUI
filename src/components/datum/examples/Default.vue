<script setup lang="ts">
import { ElfDatum } from '@xouyi/elfui'
</script>

<template>
  <p class="flex flex-wrap items-center gap-2 text-sm">
    <span class="text-muted-foreground">Battery voltage</span>
    <ElfDatum
      :value="12.4"
      unit="V"
      label="Battery voltage"
      source="Pit battery sensor"
      as-of="2026-03-14T14:05:00+03:00"
      method="Median of 5 readings"
      now="2026-03-14T14:20:00+03:00"
      time-zone="Europe/Istanbul"
    />
  </p>
</template>
