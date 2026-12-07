<script setup lang="ts">
import { ElfBulletChart } from '@xouyi/elfui'

// Sample data: a lower value is good, so the darkest band sits at the high end.
const ranges = [
  { to: 2, label: 'good' },
  { to: 5, label: 'watch' },
  { to: 10, label: 'poor' },
]
</script>

<template>
  <div class="grid w-full max-w-md gap-1">
    <ElfBulletChart label="Failed uploads" direction="lower" :value="3.5" :target="2" :ranges="ranges" :format="{ style: 'unit', unit: 'percent' }" />
    <p class="text-sm text-muted-foreground">
      Sample data. Uploads that failed in the last 7 days; below 2% is the goal.
    </p>
  </div>
</template>
