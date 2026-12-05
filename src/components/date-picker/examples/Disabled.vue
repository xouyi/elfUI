<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'
import { ElfDatePicker } from '@xouyi/elfui'
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <ElfDatePicker disabled aria-label="Locked date" />
    <ElfDatePicker disabled :model-value="new CalendarDate(2026, 12, 10)" aria-label="Locked date with value" />
  </div>
</template>
