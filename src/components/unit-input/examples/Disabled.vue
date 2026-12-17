<script setup lang="ts">
import { ElfUnitInput } from '@xouyi/elfui'

const units = [
  { value: 'l', label: 'Litres', factor: 1 },
  { value: 'gal', label: 'US gallons', factor: 0.264172 },
]
</script>

<template>
  <div class="w-full max-w-sm">
    <ElfUnitInput :model-value="45" :units="units" label="Tank volume" disabled />
  </div>
</template>
