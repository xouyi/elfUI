<script setup lang="ts">
import { ElfFileUpload } from '@xouyi/elfui'
import { ref } from 'vue'

const files = ref<File[]>([])
</script>

<template>
  <div class="w-full max-w-md">
    <ElfFileUpload v-model="files" variant="button" accept=".pdf,.docx">
      PDF or Word
    </ElfFileUpload>
  </div>
</template>
