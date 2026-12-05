<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { CalendarDate, getDayOfWeek } from '@internationalized/date'
import { ElfCalendar } from '@xouyi/elfui'

// Weekends and the 24th are unavailable: they stay visible but cannot be selected.
function isUnavailable(date: DateValue) {
  const day = getDayOfWeek(date, 'en')
  return day === 0 || day === 6 || date.day === 24
}
</script>

<template>
  <ElfCalendar :default-placeholder="new CalendarDate(2026, 12, 1)" :is-date-unavailable="isUnavailable" class="rounded-md border" />
</template>
