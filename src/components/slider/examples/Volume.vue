<script setup lang="ts">
import { ElfButton, ElfSlider } from '@xouyi/elfui'
import { Volume1, Volume2, VolumeX } from '@lucide/vue'
import { computed, ref } from 'vue'

const volume = ref([60])
// Remembers the level to restore when the speaker button unmutes.
const previous = ref(60)

const muted = computed(() => volume.value[0] === 0)
const icon = computed(() => (muted.value ? VolumeX : (volume.value[0] ?? 0) < 50 ? Volume1 : Volume2))

function toggleMute() {
  if (muted.value) {
    volume.value = [previous.value || 50]
  }
  else {
    previous.value = volume.value[0] ?? 50
    volume.value = [0]
  }
}
</script>

<template>
  <div class="flex w-80 max-w-full items-center gap-3">
    <ElfButton
      variant="ghost"
      size="icon"
      :aria-label="muted ? 'Unmute' : 'Mute'"
      :aria-pressed="muted"
      @click="toggleMute"
    >
      <component :is="icon" />
    </ElfButton>
    <ElfSlider v-model="volume" :max="100" :step="1" aria-label="Volume" />
    <output class="w-10 text-right text-sm text-muted-foreground tabular-nums" aria-hidden="true">{{ volume[0] }}%</output>
  </div>
</template>
