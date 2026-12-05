<script setup lang="ts">
import type { FileRejection } from '@xouyi/elfui'
import { ElfFileUpload } from '@xouyi/elfui'
import { ref } from 'vue'

const files = ref<File[]>([])
const rejected = ref(0)

function onReject(rejections: FileRejection[]) {
  rejected.value += rejections.length
}
</script>

<template>
  <div class="grid w-full max-w-md gap-2">
    <ElfFileUpload
      v-model="files"
      multiple
      accept="image/*,.pdf"
      :max-size="2 * 1024 * 1024"
      :max-files="3"
      @reject="onReject"
    >
      Images or PDF, up to 2 MB each, at most 3 files
    </ElfFileUpload>
    <p class="text-sm text-muted-foreground">
      {{ files.length }} added, {{ rejected }} rejected.
    </p>
  </div>
</template>
