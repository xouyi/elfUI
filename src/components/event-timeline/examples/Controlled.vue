<script setup lang="ts">
import { ElfButton, ElfEventTimeline } from '@xouyi/elfui'
import { ref } from 'vue'

const time = ref(0)
const events = [
  { time: 45, label: 'Sample loaded', kind: 'Step' },
  { time: 210, label: 'Reading taken', kind: 'Measurement' },
  { time: 480, label: 'Second reading taken', kind: 'Measurement' },
]
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-3">
    <ElfEventTimeline v-model:time="time" :duration="600" :events="events" label="Experiment position" />
    <div class="flex flex-wrap items-center gap-2 text-sm">
      <ElfButton variant="outline" size="sm" @click="time = 0">
        Back to start
      </ElfButton>
      <span class="tabular-nums">time = {{ Math.round(time) }} s</span>
    </div>
  </div>
</template>
