<script setup lang="ts">
import { ElfLabel, ElfTextarea } from '@xouyi/elfui'
import { ref } from 'vue'

const notes = ref('Wheel 3 wobbles under load.\nCheck the spoke tension before the next ride.')
</script>

<template>
  <div class="grid w-80 gap-2">
    <ElfLabel for="textarea-notes">
      Workshop notes
    </ElfLabel>
    <ElfTextarea id="textarea-notes" v-model="notes" auto-resize :rows="2" class="max-h-48" />
    <p class="text-sm text-muted-foreground">
      Grows with the text up to 12rem, then scrolls.
    </p>
  </div>
</template>
