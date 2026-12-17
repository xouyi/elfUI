<script setup lang="ts">
import { ElfEventTimeline } from '@xouyi/elfui'
import { ref } from 'vue'

// Chapter markers of a lecture recording. There is no media element: the timeline is a plain scrubber.
const time = ref(0)
const chapters = [
  { time: 0, label: 'Course overview', kind: 'Chapter' },
  { time: 412, label: 'Limits and continuity', kind: 'Chapter' },
  { time: 1395, label: 'Worked example', kind: 'Chapter' },
  { time: 2310, label: 'Questions from the room', kind: 'Chapter' },
]
</script>

<template>
  <div class="w-full max-w-xl">
    <ElfEventTimeline v-model:time="time" :duration="2880" :events="chapters" label="Lecture position" />
  </div>
</template>
