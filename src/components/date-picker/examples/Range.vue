<script setup lang="ts">
import type { DatePickerRange } from '@xouyi/elfui'
import { ElfDateRangePicker } from '@xouyi/elfui'
import { shallowRef } from 'vue'

const range = shallowRef<DatePickerRange>()
</script>

<template>
  <ElfDateRangePicker v-model="range" clearable :number-of-months="1" aria-label="Event dates" />
</template>
