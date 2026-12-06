<script setup lang="ts">
import { ElfDatum } from '@xouyi/elfui'

const parts = [
  { name: 'M5 bolts', value: 212, unit: 'pcs', source: 'Shelf B2 count', asOf: '2026-03-10T16:00:00+03:00' },
  { name: 'Wire 14 AWG', value: 38, unit: 'm', source: 'Spool label', asOf: '2026-03-02T11:30:00+03:00' },
  { name: 'Battery 12 V', value: 6, unit: 'pcs', source: 'Charging rack scan', asOf: '2026-03-14T13:55:00+03:00' },
]
const week = 7 * 24 * 60 * 60 * 1000
</script>

<template>
  <ul class="grid w-full max-w-sm divide-y rounded-lg border text-sm">
    <li v-for="part in parts" :key="part.name" class="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
      <span>{{ part.name }}</span>
      <ElfDatum
        :value="part.value"
        :unit="part.unit"
        :label="part.name"
        :source="part.source"
        :as-of="part.asOf"
        :stale-after="week"
        now="2026-03-14T14:20:00+03:00"
        time-zone="Europe/Istanbul"
      />
    </li>
  </ul>
</template>
