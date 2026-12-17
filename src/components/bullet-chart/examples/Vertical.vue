<script setup lang="ts">
import { ElfBulletChart } from '@xouyi/elfui'

// Sample data: off-grid cabin storage banks.
const ranges = [
  { to: 11, label: 'replace' },
  { to: 12, label: 'usable' },
  { to: 13.5, label: 'full' },
]
const format = { style: 'unit', unit: 'volt', maximumFractionDigits: 1 } as const
</script>

<template>
  <div class="flex flex-wrap items-end gap-6">
    <ElfBulletChart orientation="vertical" label="Bank 1" :value="12.6" :target="12" :ranges="ranges" :max="13.5" :format="format" />
    <ElfBulletChart orientation="vertical" label="Bank 2" :value="11.4" :target="12" :ranges="ranges" :max="13.5" :format="format" />
    <p class="max-w-48 text-sm text-muted-foreground">
      Sample data. Resting voltage in the morning; the line marks the 12 V replacement threshold.
    </p>
  </div>
</template>
