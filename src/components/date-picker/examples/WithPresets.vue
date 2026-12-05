<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { getLocalTimeZone, today } from '@internationalized/date'
import { ElfButton, ElfDatePicker } from '@xouyi/elfui'
import { shallowRef } from 'vue'

const date = shallowRef<DateValue>()
const presets = [
  { label: 'Today', days: 0 },
  { label: 'In 7 days', days: 7 },
  { label: 'In 30 days', days: 30 },
]

function pick(days: number, close: () => void) {
  date.value = today(getLocalTimeZone()).add({ days })
  close()
}
</script>

<template>
  <ElfDatePicker v-model="date" aria-label="Deadline">
    <template #footer="{ close }">
      <div class="flex flex-wrap gap-2 border-t p-3">
        <ElfButton v-for="preset in presets" :key="preset.days" size="sm" variant="outline" @click="pick(preset.days, close)">
          {{ preset.label }}
        </ElfButton>
      </div>
    </template>
  </ElfDatePicker>
</template>
