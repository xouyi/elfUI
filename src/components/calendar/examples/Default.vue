<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { CalendarDate } from '@internationalized/date'
import { ElfCalendar } from '@xouyi/elfui'
import { shallowRef } from 'vue'

const date = shallowRef<DateValue | undefined>(new CalendarDate(2026, 12, 10))
</script>

<template>
  <div class="flex flex-col items-start gap-3">
    <ElfCalendar v-model="date" class="rounded-md border" />
    <p class="text-sm text-muted-foreground">
      Selected: <output data-testid="calendar-value">{{ date?.toString() ?? 'none' }}</output>
    </p>
  </div>
</template>
