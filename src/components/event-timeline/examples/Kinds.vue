<script setup lang="ts">
import { ElfEventTimeline } from '@xouyi/elfui'
import { ref } from 'vue'

// An incident timeline: each kind of event gets its own shape, and the kinds are listed under the track.
const time = ref(540)
const events = [
  { time: 60, label: 'Latency alert fired', kind: 'Alert' },
  { time: 190, label: 'On-call acknowledged', kind: 'Action' },
  { time: 420, label: 'Traffic moved to the standby region', kind: 'Action' },
  { time: 575, label: 'Second alert on checkout', kind: 'Alert' },
  { time: 900, label: 'Error rate back to normal', kind: 'Resolved' },
  { time: 1020, label: 'Incident closed', kind: 'Resolved' },
]
</script>

<template>
  <div class="w-full max-w-xl">
    <ElfEventTimeline v-model:time="time" :duration="1200" :events="events" label="Incident position" />
  </div>
</template>
