<script setup lang="ts">
import { ElfLabel, ElfRadioGroup, ElfRadioGroupItem } from '@xouyi/elfui'
import { ref } from 'vue'

const plan = ref('standard')
const plans = [
  { value: 'standard', label: 'Standard', text: 'Classes on weekday evenings.' },
  { value: 'extended', label: 'Extended', text: 'Weekday evenings plus Saturday workshops.' },
  { value: 'full', label: 'Full', text: 'Everything above, plus weekend trips.' },
]
</script>

<template>
  <ElfRadioGroup v-model="plan" aria-label="Attendance plan" class="w-96">
    <div v-for="item in plans" :key="item.value" class="flex items-start gap-3">
      <ElfRadioGroupItem
        :id="`radio-plan-${item.value}`"
        :value="item.value"
        :aria-describedby="`radio-plan-${item.value}-text`"
        class="mt-0.5"
      />
      <div class="grid gap-1.5">
        <ElfLabel :for="`radio-plan-${item.value}`">
          {{ item.label }}
        </ElfLabel>
        <p :id="`radio-plan-${item.value}-text`" class="text-sm text-muted-foreground">
          {{ item.text }}
        </p>
      </div>
    </div>
  </ElfRadioGroup>
</template>
