<script setup lang="ts">
import { ElfEventTimeline } from '@xouyi/elfui'
import { onBeforeUnmount, onMounted, ref } from 'vue'

// A podcast episode. The audio is two minutes of silence generated here, so the example needs no file; use your own source.
const DURATION = 120
const audio = ref<HTMLAudioElement | null>(null)
const src = ref<string>()
const time = ref(0)
const events = [
  { time: 15, label: 'Cold open', kind: 'Segment' },
  { time: 50, label: 'Guest introduced', kind: 'Segment' },
  { time: 95, label: 'Sponsor message', kind: 'Ad' },
]

onMounted(() => {
  const rate = 1000
  const bytes = new Uint8Array(44 + DURATION * rate).fill(128)
  const view = new DataView(bytes.buffer)
  const text = (at: number, s: string) => [...s].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  view.setUint32(4, bytes.length - 8, true)
  text(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, rate, true)
  view.setUint32(28, rate, true)
  view.setUint16(32, 1, true)
  view.setUint16(34, 8, true)
  text(36, 'data')
  view.setUint32(40, DURATION * rate, true)
  src.value = URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }))
})
onBeforeUnmount(() => src.value && URL.revokeObjectURL(src.value))
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-3">
    <audio ref="audio" :src="src" controls class="w-full" aria-label="Episode audio (silent sample)" />
    <ElfEventTimeline v-model:time="time" :duration="DURATION" :events="events" :media="audio" label="Episode position" />
  </div>
</template>
