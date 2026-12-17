<script setup lang="ts">
import { ElfUnitInput } from '@xouyi/elfui'
import { ref } from 'vue'

const units = [
  { value: 'g', label: 'Grams', factor: 1 },
  { value: 'oz', label: 'Ounces', factor: 0.03527396 },
  { value: 'kg', label: 'Kilograms', factor: 0.001 },
]
const flour = ref(500)
const butter = ref(125)
</script>

<template>
  <div class="grid w-full max-w-sm gap-4">
    <div class="grid gap-1.5">
      <p class="text-sm font-medium">
        Flour
      </p>
      <ElfUnitInput v-model="flour" :units="units" label="Flour" :min="0" :precision="1" />
    </div>
    <div class="grid gap-1.5">
      <p class="text-sm font-medium">
        Butter
      </p>
      <ElfUnitInput v-model="butter" :units="units" label="Butter" default-unit="oz" :min="0" :precision="1" />
    </div>
  </div>
</template>
