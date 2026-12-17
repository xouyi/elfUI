<script setup lang="ts">
import { ElfEventTimeline } from '@xouyi/elfui'
import { ref } from 'vue'

// A long recording zoomed to three times the width; the track scrolls sideways inside its own container.
const time = ref(1200)
const zoom = ref(3)
const events = [
  { time: 300, label: 'Intro', kind: 'Segment' },
  { time: 1020, label: 'Listener question', kind: 'Question' },
  { time: 1500, label: 'Interview begins', kind: 'Segment' },
  { time: 1710, label: 'Follow-up question', kind: 'Question' },
  { time: 2400, label: 'Closing thoughts', kind: 'Segment' },
]
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-3">
    <label class="flex items-center gap-2 text-sm">
      Zoom
      <input v-model.number="zoom" type="range" min="1" max="6" step="1" class="w-32">
      <span class="tabular-nums">{{ zoom }}x</span>
    </label>
    <ElfEventTimeline v-model:time="time" :duration="3000" :events="events" :zoom="zoom" label="Episode position" />
  </div>
</template>
