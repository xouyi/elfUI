<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { CalendarDate } from '@internationalized/date'
import { ElfRangeCalendar } from '@xouyi/elfui'
import { shallowRef } from 'vue'

const range = shallowRef<{ start: DateValue | undefined, end: DateValue | undefined }>({ start: new CalendarDate(2026, 12, 7), end: new CalendarDate(2026, 12, 12) })
</script>

<template>
  <div class="flex flex-col items-start gap-3">
    <ElfRangeCalendar v-model="range" class="rounded-md border" />
    <p class="text-sm text-muted-foreground">
      Selected: <output data-testid="range-value">{{ range.start?.toString() ?? '…' }} to {{ range.end?.toString() ?? '…' }}</output>
    </p>
  </div>
</template>
