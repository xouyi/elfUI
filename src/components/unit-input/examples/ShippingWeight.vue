<script setup lang="ts">
import { ElfUnitInput } from '@xouyi/elfui'
import { ref } from 'vue'

const units = [
  { value: 'kg', label: 'Kilograms', factor: 1 },
  { value: 'lb', label: 'Pounds', factor: 2.2046226218 },
]
const weight = ref(2.5)
const unit = ref('lb')
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <ElfUnitInput v-model="weight" v-model:unit="unit" :units="units" label="Parcel weight" :min="0" :max="30" :step="0.5" />
    <p class="text-sm text-muted-foreground tabular-nums">
      The carrier receives {{ weight }} kg. The label shows {{ unit === 'lb' ? 'pounds' : 'kilograms' }}.
    </p>
  </div>
</template>
