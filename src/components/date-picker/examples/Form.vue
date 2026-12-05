<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { CalendarDate } from '@internationalized/date'
import { ElfButton, ElfDatePicker, ElfField, ElfFieldControl } from '@xouyi/elfui'
import { computed, ref, shallowRef } from 'vue'

const date = shallowRef<DateValue>()
const submitted = ref(false)
const error = computed(() => (submitted.value && !date.value ? 'Choose the date of the event.' : undefined))
// Registration closes on the last day of the year.
const max = new CalendarDate(2026, 12, 31)
</script>

<template>
  <form class="flex w-72 max-w-full flex-col gap-4" novalidate @submit.prevent="submitted = true">
    <ElfField label="Event date" description="Registration closes on 31 December 2026." required :error="error">
      <ElfFieldControl>
        <ElfDatePicker v-model="date" :max-value="max" class="w-full" />
      </ElfFieldControl>
    </ElfField>
    <ElfButton type="submit" class="self-start">
      Register
    </ElfButton>
  </form>
</template>
