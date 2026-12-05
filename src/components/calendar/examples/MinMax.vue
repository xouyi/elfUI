<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'
import { ElfCalendar } from '@xouyi/elfui'

// Only the second half of December 2026 can be picked.
const min = new CalendarDate(2026, 12, 15)
const max = new CalendarDate(2026, 12, 31)
</script>

<template>
  <ElfCalendar :default-value="new CalendarDate(2026, 12, 20)" :min-value="min" :max-value="max" class="rounded-md border" />
</template>
