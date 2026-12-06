<script setup lang="ts">
import { ElfBulletChart } from '@xouyi/elfui'

// Sample data: one row per team, the same scale so the bars compare.
const teams = [
  { name: 'Team 1', value: 84 },
  { name: 'Team 2', value: 61 },
  { name: 'Team 3', value: 47 },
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
        Scoring accuracy by team
      </h3>
      <p class="text-sm text-muted-foreground">
        Sample data. Share of shots scored over the qualification matches; the line is the 70% team goal.
      </p>
    </div>
    <ElfBulletChart
      v-for="team in teams"
      :key="team.name"
      :label="team.name"
      :value="team.value"
      :target="70"
      :ranges="ranges"
      :max="100"
      :format="{ style: 'unit', unit: 'percent' }"
    />
  </section>
</template>
