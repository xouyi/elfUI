<script setup lang="ts">
import { ElfBulletChart } from '@xouyi/elfui'

// Sample data: course completion against the term goal.
const ranges = [
  { to: 50, label: 'behind' },
  { to: 80, label: 'on track' },
  { to: 100, label: 'ahead' },
]
</script>

<template>
  <div class="grid w-full max-w-md gap-1">
    <ElfBulletChart label="Course completion" :value="72" :target="80" :ranges="ranges" :format="{ style: 'unit', unit: 'percent' }" />
    <p class="text-sm text-muted-foreground">
      Sample data. Share of lessons finished, term 1, goal 80%.
    </p>
  </div>
</template>
