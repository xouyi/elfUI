<script setup lang="ts">
import { ElfConfigProvider, ElfDatum } from '@xouyi/elfui'
</script>

<template>
  <ElfConfigProvider locale="tr">
    <p class="flex flex-wrap items-center gap-2 text-sm">
      <span class="text-muted-foreground">Panel gerilimi</span>
      <ElfDatum
        :value="12.4"
        unit="V"
        label="Panel gerilimi"
        source="Çatı evirici sensörü"
        as-of="2026-03-14T14:05:00+03:00"
        now="2026-03-14T14:20:00+03:00"
        time-zone="Africa/Nairobi"
      />
    </p>
  </ElfConfigProvider>
</template>
