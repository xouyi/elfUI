<script setup lang="ts">
import { ElfDatum } from '@xouyi/elfui'

// A reading counts as stale after one hour.
const oneHour = 60 * 60 * 1000
</script>

<template>
  <div class="grid gap-3 text-sm">
    <p class="flex flex-wrap items-center gap-2">
      <span class="w-36 text-muted-foreground">Fresh reading</span>
      <ElfDatum
        :value="12.4"
        unit="V"
        label="Battery voltage, fresh"
        source="Pit battery sensor"
        as-of="2026-03-14T14:05:00+03:00"
        :stale-after="oneHour"
        now="2026-03-14T14:20:00+03:00"
        time-zone="Europe/Istanbul"
      />
    </p>
    <p class="flex flex-wrap items-center gap-2">
      <span class="w-36 text-muted-foreground">Old reading</span>
      <ElfDatum
        :value="11.9"
        unit="V"
        label="Battery voltage, old"
        source="Pit battery sensor"
        as-of="2026-03-14T08:30:00+03:00"
        :stale-after="oneHour"
        now="2026-03-14T14:20:00+03:00"
        time-zone="Europe/Istanbul"
      />
    </p>
  </div>
</template>
