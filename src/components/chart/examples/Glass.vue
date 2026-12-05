<script setup lang="ts">
import { ElfAreaChart } from '@xouyi/elfui'

const data = [
  { day: 'Mon', scans: 12 },
  { day: 'Tue', scans: 30 },
  { day: 'Wed', scans: 22 },
  { day: 'Thu', scans: 41 },
  { day: 'Fri', scans: 36 },
]
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfAreaChart
      glass
      :data="data"
      index="day"
      :categories="['scans']"
      :config="{ scans: { label: 'Scans' } }"
      :height="200"
      :show-legend="false"
      title="Scouting scans per day"
      description="Scans peak on Thursday with 41."
    />
  </div>
</template>
