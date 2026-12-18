<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import { ElfDatePicker } from '@xouyi/elfui'
import { shallowRef } from 'vue'

const date = shallowRef<DateValue>()
</script>

<template>
  <ElfDatePicker v-model="date" clearable aria-label="Booking date" />
</template>
