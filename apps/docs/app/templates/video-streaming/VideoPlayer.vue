<script setup lang="ts">
import { Captions, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from '@lucide/vue'
import { formatTime } from './data'
import type { Video } from './data'

const props = defineProps<{ video: Video, autoStart: boolean }>()
const emit = defineEmits<{ ended: [] }>()

const playing = ref(false)
const position = ref([0])
const volume = ref([70])
const muted = ref(false)
const captionsOn = ref(true)
const fullscreen = ref(false)

let timer: ReturnType<typeof setInterval> | undefined

function stop() {
  if (timer) clearInterval(timer)
  timer = undefined
}

function start() {
  stop()
  timer = setInterval(() => {
    const next = (position.value[0] ?? 0) + 1
    if (next >= props.video.duration) {
      position.value = [props.video.duration]
      playing.value = false
      emit('ended')
      return
    }
    position.value = [next]
  }, 1000)
}

watch(playing, (value) => {
  if (value) start()
  else stop()
})

function toggle() {
  if (!playing.value && (position.value[0] ?? 0) >= props.video.duration) position.value = [0]
  playing.value = !playing.value
}

const shownVolume = computed(() => (muted.value ? 0 : (volume.value[0] ?? 0)))
const caption = computed(() => props.video.captions[Math.floor((position.value[0] ?? 0) / 6) % props.video.captions.length])

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && fullscreen.value) fullscreen.value = false
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  // A video reached through autoplay starts by itself.
  if (props.autoStart) playing.value = true
})
onBeforeUnmount(() => {
  stop()
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <section
    aria-label="Video player"
    class="relative overflow-hidden border bg-card text-card-foreground"
    :class="fullscreen ? 'fixed inset-0 z-60 grid rounded-none' : 'aspect-video rounded-lg'"
  >
    <div class="absolute inset-0" :class="video.gradient" aria-hidden="true" />
    <button
      type="button"
      class="absolute inset-0 grid place-items-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
      :aria-label="playing ? 'Pause' : 'Play'"
      @click="toggle"
    >
      <span
        class="grid size-16 place-items-center rounded-full bg-background/80 text-foreground backdrop-blur transition-opacity motion-reduce:transition-none"
        :class="playing ? 'opacity-0' : 'opacity-100'"
      >
        <Play class="size-7" aria-hidden="true" />
      </span>
    </button>
    <p
      v-if="captionsOn && playing"
      class="pointer-events-none absolute inset-x-4 bottom-20 mx-auto w-fit max-w-full rounded-md bg-background/90 px-3 py-1 text-center text-sm text-foreground"
      aria-hidden="true"
    >
      {{ caption }}
    </p>
    <div class="absolute inset-x-0 bottom-0 grid gap-1 bg-background/85 px-3 pt-2 pb-2 text-foreground backdrop-blur-sm">
      <ElfSlider v-model="position" :max="video.duration" :step="1" aria-label="Seek" size="sm" />
      <div class="flex items-center gap-1 sm:gap-2">
        <ElfButton variant="ghost" size="icon" :aria-label="playing ? 'Pause' : 'Play'" @click="toggle">
          <Pause v-if="playing" aria-hidden="true" />
          <Play v-else aria-hidden="true" />
        </ElfButton>
        <ElfButton variant="ghost" size="icon" :aria-label="muted ? 'Unmute' : 'Mute'" :aria-pressed="muted" @click="muted = !muted">
          <VolumeX v-if="muted || shownVolume === 0" aria-hidden="true" />
          <Volume2 v-else aria-hidden="true" />
        </ElfButton>
        <ElfSlider
          :model-value="[shownVolume]"
          :max="100"
          size="sm"
          aria-label="Volume"
          class="hidden w-20 sm:flex"
          @update:model-value="(v) => { volume = v ?? [0]; muted = false }"
        />
        <span class="ml-1 text-xs tabular-nums">{{ formatTime(position[0] ?? 0) }} / {{ formatTime(video.duration) }}</span>
        <span class="flex-1" />
        <ElfToggle v-model="captionsOn" variant="default" size="sm" aria-label="Captions">
          <Captions aria-hidden="true" />
        </ElfToggle>
        <ElfButton variant="ghost" size="icon" :aria-label="fullscreen ? 'Exit full screen' : 'Full screen'" @click="fullscreen = !fullscreen">
          <Minimize v-if="fullscreen" aria-hidden="true" />
          <Maximize v-else aria-hidden="true" />
        </ElfButton>
      </div>
    </div>
  </section>
</template>
