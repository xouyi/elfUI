<script setup lang="ts">
import type { DatePickerRange } from '@xouyi/elfui'
import { ElfConfigProvider, ElfDateRangePicker } from '@xouyi/elfui'
import { shallowRef } from 'vue'

const range = shallowRef<DatePickerRange>()
</script>

<template>
  <ElfConfigProvider locale="tr">
    <ElfDateRangePicker v-model="range" clearable :week-starts-on="1" aria-label="Etkinlik tarihleri" />
  </ElfConfigProvider>
</template>
