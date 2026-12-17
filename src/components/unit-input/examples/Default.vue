<script setup lang="ts">
import { ElfUnitInput } from '@xouyi/elfui'
import { ref } from 'vue'

const units = [
  { value: 'mm', label: 'Millimetres', factor: 1 },
  { value: 'cm', label: 'Centimetres', factor: 0.1 },
  { value: 'in', label: 'Inches', factor: 1 / 25.4 },
]
const width = ref(300)
</script>

<template>
  <div class="w-full max-w-sm">
    <ElfUnitInput v-model="width" :units="units" label="Shelf width" />
  </div>
</template>
