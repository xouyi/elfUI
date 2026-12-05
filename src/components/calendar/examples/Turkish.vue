<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'
import { ElfCalendar, ElfConfigProvider } from '@xouyi/elfui'
</script>

<template>
  <ElfConfigProvider locale="tr">
    <ElfCalendar :default-value="new CalendarDate(2026, 12, 10)" :week-starts-on="1" class="rounded-md border" />
  </ElfConfigProvider>
</template>
