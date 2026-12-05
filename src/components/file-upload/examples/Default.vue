<script setup lang="ts">
import { ElfFileUpload } from '@xouyi/elfui'
import { ref } from 'vue'

const files = ref<File[]>([])
</script>

<template>
  <div class="w-full max-w-md">
    <ElfFileUpload v-model="files" multiple>
      Any file type, as many as you need
    </ElfFileUpload>
  </div>
</template>
