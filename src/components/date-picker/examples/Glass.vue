<script setup lang="ts">
import { CalendarDate } from '@internationalized/date'
import { ElfDatePicker } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate flex min-h-64 w-full max-w-xl items-start justify-center overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfDatePicker glass :model-value="new CalendarDate(2026, 12, 10)" aria-label="Glass date" />
  </div>
</template>
