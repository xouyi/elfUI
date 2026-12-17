<script setup lang="ts">
import { ElfBulletChart } from '@xouyi/elfui'

// Sample data: one row per depot, the same scale so the bars compare.
const depots = [
  { name: 'North depot', value: 84 },
  { name: 'East depot', value: 61 },
  { name: 'South depot', value: 47 },
]
const ranges = [
  { to: 50, label: 'weak' },
  { to: 75, label: 'solid' },
  { to: 100, label: 'strong' },
]
</script>

<template>
  <section aria-labelledby="bullet-comparison-title" class="grid w-full max-w-md gap-3">
    <div>
      <h3 id="bullet-comparison-title" class="text-sm font-medium">
        On-time delivery by depot
      </h3>
      <p class="text-sm text-muted-foreground">
        Sample data. Share of parcels delivered on time last quarter; the line is the 70% target.
      </p>
    </div>
    <ElfBulletChart
      v-for="depot in depots"
      :key="depot.name"
      :label="depot.name"
      :value="depot.value"
      :target="70"
      :ranges="ranges"
      :max="100"
      :format="{ style: 'unit', unit: 'percent' }"
    />
  </section>
</template>
