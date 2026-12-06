<script setup lang="ts">
import { Heart, ListMusic, Mic2, Pause, Play, Repeat, Repeat1, Shuffle, SkipBack, SkipForward, Volume2, VolumeX } from '@lucide/vue'
import { formatTime } from './data'
import type { Track } from './data'

const props = defineProps<{ track: Track, liked: boolean }>()
defineEmits<{ prev: [], next: [], toggleLike: [], queue: [], lyrics: [] }>()

const playing = defineModel<boolean>('playing', { required: true })
const position = defineModel<number[]>('position', { required: true })
const volume = defineModel<number[]>('volume', { required: true })
const muted = defineModel<boolean>('muted', { required: true })
const shuffle = defineModel<boolean>('shuffle', { required: true })
const repeat = defineModel<'off' | 'all' | 'one'>('repeat', { required: true })

function cycleRepeat() {
  repeat.value = repeat.value === 'off' ? 'all' : repeat.value === 'all' ? 'one' : 'off'
}
const repeatLabel = computed(() => ({ off: 'Repeat: off', all: 'Repeat: all', one: 'Repeat: one' })[repeat.value])
const shown = computed(() => (muted.value ? 0 : (volume.value[0] ?? 0)))
</script>

<template>
  <footer class="border-t bg-card px-3 py-2 text-card-foreground sm:px-4" aria-label="Now playing">
    <div class="mx-auto grid max-w-6xl items-center gap-x-4 gap-y-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]">
      <div class="flex min-w-0 items-center gap-3">
        <span class="size-12 shrink-0 rounded-md border" :class="props.track.gradient" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-semibold">
            {{ props.track.title }}
          </p>
          <p class="truncate text-xs text-muted-foreground">
            {{ props.track.artist }}
          </p>
        </div>
        <ElfToggle :model-value="liked" size="sm" :aria-label="liked ? 'Remove from liked songs' : 'Add to liked songs'" @update:model-value="$emit('toggleLike')">
          <Heart :class="liked && 'fill-current'" aria-hidden="true" />
        </ElfToggle>
      </div>

      <div class="grid gap-1">
        <div class="flex items-center justify-center gap-1">
          <ElfToggle v-model="shuffle" size="sm" aria-label="Shuffle">
            <Shuffle aria-hidden="true" />
          </ElfToggle>
          <ElfButton variant="ghost" size="icon" aria-label="Previous track" @click="$emit('prev')">
            <SkipBack aria-hidden="true" />
          </ElfButton>
          <ElfButton size="icon" class="rounded-full" :aria-label="playing ? 'Pause' : 'Play'" @click="playing = !playing">
            <Pause v-if="playing" aria-hidden="true" />
            <Play v-else aria-hidden="true" />
          </ElfButton>
          <ElfButton variant="ghost" size="icon" aria-label="Next track" @click="$emit('next')">
            <SkipForward aria-hidden="true" />
          </ElfButton>
          <ElfToggle :model-value="repeat !== 'off'" size="sm" :aria-label="repeatLabel" @update:model-value="cycleRepeat">
            <Repeat1 v-if="repeat === 'one'" aria-hidden="true" />
            <Repeat v-else aria-hidden="true" />
          </ElfToggle>
        </div>
        <div class="flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
          <span class="w-10 text-right">{{ formatTime(position[0] ?? 0) }}</span>
          <ElfSlider v-model="position" :max="props.track.duration" :step="1" size="sm" aria-label="Seek" class="flex-1" />
          <span class="w-10">{{ formatTime(props.track.duration) }}</span>
        </div>
      </div>

      <div class="hidden items-center justify-end gap-1 md:flex">
        <ElfButton variant="ghost" size="icon" aria-label="Show lyrics" @click="$emit('lyrics')">
          <Mic2 aria-hidden="true" />
        </ElfButton>
        <ElfButton variant="ghost" size="icon" aria-label="Open queue" @click="$emit('queue')">
          <ListMusic aria-hidden="true" />
        </ElfButton>
        <ElfButton variant="ghost" size="icon" :aria-label="muted ? 'Unmute' : 'Mute'" @click="muted = !muted">
          <VolumeX v-if="muted || shown === 0" aria-hidden="true" />
          <Volume2 v-else aria-hidden="true" />
        </ElfButton>
        <ElfSlider :model-value="[shown]" size="sm" aria-label="Volume" class="w-24" @update:model-value="(v) => { volume = v ?? [0]; muted = false }" />
      </div>
    </div>
    <div class="mt-1 flex justify-center gap-2 md:hidden">
      <ElfButton variant="ghost" size="sm" @click="$emit('lyrics')">
        <Mic2 aria-hidden="true" /> Lyrics
      </ElfButton>
      <ElfButton variant="ghost" size="sm" @click="$emit('queue')">
        <ListMusic aria-hidden="true" /> Queue
      </ElfButton>
    </div>
  </footer>
</template>
