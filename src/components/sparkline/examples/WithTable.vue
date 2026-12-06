<script setup lang="ts">
import { ElfSparkline } from '@xouyi/elfui'

const hours = [3, 5, 4, 9, 12, 8]
const labels = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00']
</script>

<template>
  <p class="flex flex-wrap items-center gap-3 text-sm">
    <span class="font-medium">Sign-ins per hour</span>
    <ElfSparkline :data="hours" :labels="labels" table :show="['max']" />
    <span class="text-muted-foreground">Sample data, 08:00 to 13:00. A table with every value is available to screen readers.</span>
  </p>
</template>
