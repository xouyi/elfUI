<script setup lang="ts">
import { ElfUnitInput } from '@xouyi/elfui'
import { ref } from 'vue'

const units = [
  { value: 'g', label: 'Grams', factor: 1 },
  { value: 'oz', label: 'Ounces', factor: 0.03527396 },
]
const flour = ref(250)
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <ElfUnitInput v-model="flour" :units="units" label="Small flour" size="sm" />
    <ElfUnitInput v-model="flour" :units="units" label="Default flour" />
    <ElfUnitInput v-model="flour" :units="units" label="Large flour" size="lg" />
  </div>
</template>
