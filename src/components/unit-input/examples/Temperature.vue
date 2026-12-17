<script setup lang="ts">
import { ElfUnitInput } from '@xouyi/elfui'
import { ref } from 'vue'

// The base unit is Celsius; Fahrenheit and Kelvin add an offset.
const units = [
  { value: 'c', label: 'Celsius', factor: 1 },
  { value: 'f', label: 'Fahrenheit', factor: 1.8, offset: 32 },
  { value: 'k', label: 'Kelvin', factor: 1, offset: 273.15 },
]
const temperature = ref(-4)
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <ElfUnitInput v-model="temperature" :units="units" label="Freezer temperature" :precision="1" />
    <p class="text-sm text-muted-foreground tabular-nums">
      Stored as {{ temperature }} degrees Celsius.
    </p>
  </div>
</template>
