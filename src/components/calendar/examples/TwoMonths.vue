<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'
import { ElfRangeCalendar } from '@xouyi/elfui'
</script>

<template>
  <ElfRangeCalendar
    :number-of-months="2"
    :default-placeholder="new CalendarDate(2026, 12, 1)"
    :default-value="{ start: new CalendarDate(2026, 12, 28), end: new CalendarDate(2027, 1, 4) }"
    class="max-w-full overflow-x-auto rounded-md border"
  />
</template>
