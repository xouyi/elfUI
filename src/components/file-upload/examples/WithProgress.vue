<script setup lang="ts">
import { ElfFileUpload } from '@xouyi/elfui'
import { onBeforeUnmount, reactive, ref } from 'vue'

const files = ref<File[]>([])
const progress = reactive(new Map<File, number>())
const timers = new Map<File, ReturnType<typeof setInterval>>()

// Simulated upload: ElfFileUpload only shows the progress you give it. Replace this with your own request.
function upload(file: File) {
  progress.set(file, 0)
  const timer = setInterval(() => {
    const next = Math.min(100, (progress.get(file) ?? 0) + 25)
    progress.set(file, next)
    if (next === 100) {
      clearInterval(timer)
      timers.delete(file)
    }
  }, 400)
  timers.set(file, timer)
}

function onUpdate(next: File[]) {
  files.value = next
  for (const file of next) {
    if (!progress.has(file))
      upload(file)
  }
}

onBeforeUnmount(() => timers.forEach(timer => clearInterval(timer)))
</script>

<template>
  <div class="w-full max-w-md">
    <ElfFileUpload
      :model-value="files"
      multiple
      :progress="file => progress.get(file)"
      @update:model-value="onUpdate"
    >
      Progress is simulated in this example
    </ElfFileUpload>
  </div>
</template>
